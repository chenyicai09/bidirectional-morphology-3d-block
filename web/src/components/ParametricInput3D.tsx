import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';

interface ParametricInput3DProps {
  metrics15d: number[];
}

/**
 * Frameless transparent WebGL 3D Input Query Massing in Swiss CAD translucent wireframe + bold ink-black edges.
 */
export const ParametricInput3D: React.FC<ParametricInput3DProps> = ({ metrics15d }) => {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const metricsRef = useRef<number[]>(metrics15d);
  metricsRef.current = metrics15d;

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const width = container.clientWidth || 260;
    const height = container.clientHeight || 190;

    const scene = new THREE.Scene();

    const camera = new THREE.PerspectiveCamera(32, width / height, 1, 5000);
    camera.position.set(76, 62, 76);

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance',
    });
    renderer.setClearColor(0x000000, 0);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(width, height);
    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    const hemi = new THREE.HemisphereLight(0xffffff, 0x9aa0a8, 1.25);
    scene.add(hemi);

    const sun = new THREE.DirectionalLight(0xffffff, 0.9);
    sun.position.set(160, 300, 140);
    scene.add(sun);

    // Subtle ground block footprint plate + crisp dark border
    const plotGeo = new THREE.BufferGeometry();
    const plotMat = new THREE.MeshBasicMaterial({
      color: 0x111317,
      transparent: true,
      opacity: 0.06,
      side: THREE.DoubleSide,
      depthWrite: false,
    });
    const plotMesh = new THREE.Mesh(plotGeo, plotMat);
    scene.add(plotMesh);

    const outlineGeo = new THREE.BufferGeometry();
    const outlineMat = new THREE.LineBasicMaterial({
      color: 0x111317,
      transparent: true,
      opacity: 0.55,
    });
    const outlineLoop = new THREE.LineLoop(outlineGeo, outlineMat);
    outlineLoop.position.y = 0.2;
    scene.add(outlineLoop);

    const MAX_SLOTS = 36;
    const unitBox = new THREE.BoxGeometry(1, 1, 1);
    unitBox.translate(0, 0.5, 0);
    const unitEdges = new THREE.EdgesGeometry(unitBox);

    const buildingSlots: { mesh: THREE.Mesh; edges: THREE.LineSegments }[] = [];
    const bldgGroup = new THREE.Group();
    scene.add(bldgGroup);

    const glassMat = new THREE.MeshPhysicalMaterial({
      color: 0xf4f6f8,
      roughness: 0.35,
      metalness: 0.02,
      transparent: true,
      opacity: 0.42,
      depthWrite: false,
    });
    const inkEdgeMat = new THREE.LineBasicMaterial({
      color: 0x111317,
      transparent: true,
      opacity: 0.88,
    });

    for (let i = 0; i < MAX_SLOTS; i++) {
      const mesh = new THREE.Mesh(unitBox, glassMat);
      const edges = new THREE.LineSegments(unitEdges, inkEdgeMat);
      mesh.add(edges);
      mesh.visible = false;
      bldgGroup.add(mesh);
      buildingSlots.push({ mesh, edges });
    }

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.06;
    controls.autoRotate = true;
    controls.autoRotateSpeed = 1.2;
    controls.enableZoom = false;
    controls.maxPolarAngle = Math.PI * 0.48;

    const updateMassingFromMetrics = (m: number[]) => {
      const maxH = Math.max(4, m[0] || 24);
      const bcr = Math.max(0.06, Math.min(0.88, m[1] || 0.35));
      const far = Math.max(0.15, m[2] || 1.8);
      const minH = Math.max(3, Math.min(maxH, m[3] || 8));
      const sdh = Math.max(0, m[5] || 5);
      const wah = Math.max(4, m[6] || (far / Math.max(bcr, 0.1)) * 3.2);
      const nobRaw = Math.max(1, Math.round(m[9] || 12));
      const ba = Math.max(3500, Math.min(180000, m[10] || 18000));
      const bsf = Math.max(0.22, Math.min(0.98, m[13] || 0.62));
      const bss = Math.max(0.45, Math.min(0.99, m[14] || 0.88));

      const aspect = 1 + (1 - bsf) * 1.9;
      const normArea = 2600 + Math.pow(ba, 0.36) * 65;
      const L = Math.sqrt(normArea * aspect);
      const W = Math.sqrt(normArea / aspect);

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
      outlineGeo.setAttribute(
        'position',
        new THREE.Float32BufferAttribute([...p0, ...p1, ...p2, ...p3], 3)
      );

      const N = Math.min(MAX_SLOTS, Math.max(1, nobRaw));
      const cols = Math.max(1, Math.round(Math.sqrt(N * aspect)));
      const rows = Math.max(1, Math.ceil(N / cols));

      const pad = 0.08;
      const cellL = (L * (1 - 2 * pad)) / cols;
      const cellW = (W * (1 - 2 * pad)) / rows;
      const fillRatio = Math.sqrt(Math.min(0.92, bcr * 1.18));
      const hasCourtyard = bcr < 0.44 && rows >= 3 && cols >= 3;

      let placed = 0;
      for (let r = 0; r < rows; r++) {
        const v = rows === 1 ? 0.5 : r / (rows - 1);
        const rowHalfW = hwBot * (1 - v) + hwTop * v;
        const rowLeftX = -hl * (1 - v) + -hl * taper * v;
        const spanX = hl - rowLeftX;

        for (let c = 0; c < cols; c++) {
          if (placed >= N) break;
          const isInner =
            hasCourtyard && r > 0 && r < rows - 1 && c > 0 && c < cols - 1;
          if (isInner && N - placed < (rows - r) * cols - c) continue;

          const u = (c + 0.5) / cols;
          const cx = rowLeftX + pad * spanX + u * spanX * (1 - 2 * pad);
          const cz = hwBot * (1 - pad) - ((r + 0.5) / rows) * W * (1 - 2 * pad);

          const wave =
            Math.sin(placed * 2.39996 + r * 1.1) * 0.5 + Math.cos(c * 1.7 - r * 0.9) * 0.5;
          const rawH = wah + wave * sdh * 1.15;
          const bHeight = Math.max(minH * 0.7, Math.min(maxH * 1.05, Math.max(3.5, rawH))) * 0.72;

          const bw = Math.max(3.2, Math.min(cellL, (spanX / cols) * 0.9) * fillRatio * 0.86);
          const bd = Math.max(3.2, Math.min(cellW, (rowHalfW * 2) / rows) * fillRatio * 0.86);

          const slot = buildingSlots[placed];
          slot.mesh.visible = true;
          slot.mesh.position.set(cx, 0.1, cz);
          slot.mesh.scale.set(bw, bHeight, bd);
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

  return <div ref={mountRef} className="w-full h-full cursor-grab active:cursor-grabbing" />;
};
