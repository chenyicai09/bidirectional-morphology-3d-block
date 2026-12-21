import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';

interface ParametricInput3DProps {
  metrics15d: number[];
}

function heightColor(h: number): THREE.Color {
  if (h < 15) {
    const t = Math.max(0, Math.min(1, h / 15));
    return new THREE.Color().setRGB(
      (90 + t * 30) / 255,
      (160 + t * 50) / 255,
      (240 - t * 20) / 255
    );
  }
  if (h < 50) {
    const t = (h - 15) / 35;
    return new THREE.Color().setRGB(
      (75 + t * 155) / 255,
      (205 - t * 20) / 255,
      (195 - t * 115) / 255
    );
  }
  const t = Math.min(1, (h - 50) / 80);
  return new THREE.Color().setRGB(
    (240 + t * 15) / 255,
    (175 - t * 75) / 255,
    (75 - t * 30) / 255
  );
}

/**
 * Real-time 60 FPS parametric 3D urban block massing generator driven directly by the 15 UMIs:
 *   0: MaxH, 1: BCR, 2: FAR, 3: MinH, 4: AveH, 5: SDH, 6: WAH,
 *   7: CAR, 8: GHWR, 9: NOB, 10: BA, 11: AS, 12: OSR, 13: BSF, 14: BSS
 */
export const ParametricInput3D: React.FC<ParametricInput3DProps> = ({ metrics15d }) => {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const metricsRef = useRef<number[]>(metrics15d);
  metricsRef.current = metrics15d;

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const width = container.clientWidth || 340;
    const height = container.clientHeight || 260;

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x070b14);

    const camera = new THREE.PerspectiveCamera(34, width / height, 1, 5000);
    // Scaled down again to 3/4 of the previous displayed visual size
    camera.position.set(139, 123, 139);

    const renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(width, height);
    renderer.domElement.style.position = 'absolute';
    renderer.domElement.style.top = '0';
    renderer.domElement.style.left = '0';
    renderer.domElement.style.display = 'block';
    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    const hemi = new THREE.HemisphereLight(0xe2e8f0, 0x0f172a, 1.1);
    scene.add(hemi);

    const sun = new THREE.DirectionalLight(0xffffff, 1.45);
    sun.position.set(180, 320, 140);
    scene.add(sun);

    const rim = new THREE.DirectionalLight(0x38bdf8, 0.55);
    rim.position.set(-180, 120, -160);
    scene.add(rim);

    const grid = new THREE.GridHelper(600, 24, 0x1e293b, 0x0f172a);
    grid.position.y = -0.3;
    scene.add(grid);

    // Dynamic plot ground mesh + outline
    const plotGeo = new THREE.BufferGeometry();
    const plotMat = new THREE.MeshStandardMaterial({
      color: 0x172554,
      roughness: 0.85,
      metalness: 0.1,
      transparent: true,
      opacity: 0.65,
      side: THREE.DoubleSide,
    });
    const plotMesh = new THREE.Mesh(plotGeo, plotMat);
    scene.add(plotMesh);

    const outlineGeo = new THREE.BufferGeometry();
    const outlineMat = new THREE.LineBasicMaterial({ color: 0x38bdf8 });
    const outlineLoop = new THREE.LineLoop(outlineGeo, outlineMat);
    outlineLoop.position.y = 0.25;
    scene.add(outlineLoop);

    // Pool of up to 96 reusable building meshes + edge wireframes for zero GC churn at 60 FPS
    const MAX_SLOTS = 96;
    const unitBox = new THREE.BoxGeometry(1, 1, 1);
    unitBox.translate(0, 0.5, 0); // Anchor base at y = 0
    const unitEdges = new THREE.EdgesGeometry(unitBox);

    const buildingSlots: { mesh: THREE.Mesh; edges: THREE.LineSegments; mat: THREE.MeshStandardMaterial }[] = [];
    const bldgGroup = new THREE.Group();
    scene.add(bldgGroup);

    for (let i = 0; i < MAX_SLOTS; i++) {
      const mat = new THREE.MeshStandardMaterial({
        color: 0x38bdf8,
        roughness: 0.55,
        metalness: 0.12,
      });
      const mesh = new THREE.Mesh(unitBox, mat);
      const edges = new THREE.LineSegments(
        unitEdges,
        new THREE.LineBasicMaterial({ color: 0x0f172a, transparent: true, opacity: 0.45 })
      );
      mesh.add(edges);
      mesh.visible = false;
      bldgGroup.add(mesh);
      buildingSlots.push({ mesh, edges, mat });
    }

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.target.set(0, 6, 0);
    controls.enableDamping = true;
    controls.dampingFactor = 0.06;
    controls.autoRotate = true;
    controls.autoRotateSpeed = 1.35;
    controls.maxPolarAngle = Math.PI * 0.48;

    const updateMassingFromMetrics = (m: number[]) => {
      const maxH = Math.max(4, m[0] || 24);
      const bcr = Math.max(0.06, Math.min(0.88, m[1] || 0.35));
      const far = Math.max(0.15, m[2] || 1.8);
      const minH = Math.max(3, Math.min(maxH, m[3] || 8));
      const sdh = Math.max(0, m[5] || 5);
      const wah = Math.max(4, m[6] || far / Math.max(bcr, 0.1) * 3.2);
      const nobRaw = Math.max(1, Math.round(m[9] || 12));
      const ba = Math.max(3500, Math.min(180000, m[10] || 18000));
      const bsf = Math.max(0.22, Math.min(0.98, m[13] || 0.62));
      const bss = Math.max(0.45, Math.min(0.99, m[14] || 0.88));

      // Derive block width & length in normalized display meters so visual framing fills ~70% of viewport
      const aspect = 1 + (1 - bsf) * 1.9; // Lower BSF -> more elongated linear block
      const normArea = (2600 + Math.pow(ba, 0.36) * 65);
      const L = Math.sqrt(normArea * aspect);
      const W = Math.sqrt(normArea / aspect);

      // Taper top edge when BlockSquareness (BSS) decreases (e.g. triangular wedge avenue block)
      const taper = 0.25 + 0.75 * Math.max(0, Math.min(1, (bss - 0.48) / 0.45));
      const hwBot = W * 0.5;
      const hwTop = W * 0.5 * taper;
      const hl = L * 0.5;

      const p0 = [-hl, 0.05, hwBot];
      const p1 = [hl, 0.05, hwBot];
      const p2 = [hl, 0.05, -hwTop];
      const p3 = [-hl * taper, 0.05, -hwTop];

      plotGeo.setAttribute(
        'position',
        new THREE.Float32BufferAttribute([...p0, ...p1, ...p2, ...p0, ...p2, ...p3], 3)
      );
      plotGeo.computeVertexNormals();

      outlineGeo.setAttribute(
        'position',
        new THREE.Float32BufferAttribute([...p0, ...p1, ...p2, ...p3], 3)
      );

      // Arrange representative building volumes on perimeter/grid/superblock according to NOB, BCR & BA
      const effectiveN =
        nobRaw <= 36 ? nobRaw : Math.min(MAX_SLOTS, 36 + Math.round(Math.sqrt(nobRaw - 36) * 3.3));
      const N = Math.min(MAX_SLOTS, Math.max(1, effectiveN));
      const isSuperblock = nobRaw > 140 && ba > 70000;
      const cols = Math.max(1, Math.round(Math.sqrt(N * aspect)));
      const rows = Math.max(1, Math.ceil(N / cols));

      const pad = 0.07;
      const cellL = (L * (1 - 2 * pad)) / cols;
      const cellW = (W * (1 - 2 * pad)) / rows;
      const fillRatio = Math.sqrt(Math.min(0.92, bcr * 1.18));

      // Courtyard hollow threshold for low-density perimeter blocks (e.g. Case 1), distinct from multi-plot superblocks (Case 6)
      const hasCourtyard = !isSuperblock && bcr < 0.38 && rows >= 3 && cols >= 3;
      const midRow = Math.floor(rows / 2);
      const midCol = Math.floor(cols / 2);

      let placed = 0;
      for (let r = 0; r < rows; r++) {
        const v = rows === 1 ? 0.5 : r / (rows - 1); // 0 (bottom) -> 1 (top tapered)
        const rowHalfW = hwBot * (1 - v) + hwTop * v;
        const rowLeftX = -hl * (1 - v) + -hl * taper * v;
        const spanX = hl - rowLeftX;

        for (let c = 0; c < cols; c++) {
          if (placed >= N) break;
          // Subdivide superblock into 4 mini-blocks via internal cross-street aisles
          if (isSuperblock && rows >= 5 && cols >= 5 && (r === midRow || c === midCol)) {
            continue;
          }
          const isInner =
            hasCourtyard && r > 0 && r < rows - 1 && c > 0 && c < cols - 1;
          if (isInner && N - placed < (rows - r) * cols - c) {
            continue;
          }

          const u = (c + 0.5) / cols;
          const cx = rowLeftX + pad * spanX + u * spanX * (1 - 2 * pad);
          const cz = hwBot * (1 - pad) - ((r + 0.5) / rows) * W * (1 - 2 * pad);

          // Deterministic spatial height modulation matching WAH, SDH, MinH, MaxH
          const wave = Math.sin(placed * 2.39996 + r * 1.1) * 0.5 + Math.cos(c * 1.7 - r * 0.9) * 0.5;
          const rawH = wah + wave * sdh * 1.15;
          const bHeight = Math.max(minH * 0.7, Math.min(maxH * 1.05, Math.max(3.5, rawH))) * 0.72;

          const bw = Math.max(2.1, Math.min(cellL, (spanX / cols) * 0.9) * fillRatio * 0.86);
          const bd = Math.max(2.1, Math.min(cellW, (rowHalfW * 2) / rows) * fillRatio * 0.86);

          const slot = buildingSlots[placed];
          slot.mesh.visible = true;
          slot.mesh.position.set(cx, 0.1, cz);
          slot.mesh.scale.set(bw, bHeight, bd);
          slot.mat.color.copy(heightColor(bHeight / 0.72));
          placed++;
        }
      }

      for (let i = placed; i < MAX_SLOTS; i++) {
        buildingSlots[i].mesh.visible = false;
      }
    };

    let frameId = 0;
    const animate = () => {
      frameId = requestAnimationFrame(animate);
      updateMassingFromMetrics(metricsRef.current);
      controls.update();
      renderer.render(scene, camera);
    };
    animate();

    const ro = new ResizeObserver(() => {
      requestAnimationFrame(() => {
        if (!container) return;
        const w = container.clientWidth;
        const h = container.clientHeight;
        if (w > 0 && h > 0) {
          camera.aspect = w / h;
          camera.updateProjectionMatrix();
          renderer.setSize(w, h);
        }
      });
    });
    ro.observe(container);

    return () => {
      cancelAnimationFrame(frameId);
      ro.disconnect();
      controls.dispose();
      renderer.dispose();
    };
  }, []);

  return (
    <div
      ref={mountRef}
      className="relative w-full h-full min-h-[160px] overflow-hidden cursor-grab active:cursor-grabbing"
    />
  );
};
