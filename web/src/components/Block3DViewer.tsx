import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import earcut from 'earcut';
import { Download, Layers, Palette, RotateCcw, RefreshCw } from 'lucide-react';
import { blockStore, triggerObjDownload } from '../lib/blockStore';
import type { BlockGeometryData } from '../types';

interface Block3DViewerProps {
  sampleIndex: number;
  metrics15d?: number[];
  lang: 'en' | 'zh';
  titleBadge?: string;
}

function getHeightRgb(h: number): [number, number, number] {
  if (h < 15) {
    const t = Math.min(1, h / 15);
    return [(90 + t * 25) / 255, (155 + t * 50) / 255, (235 - t * 20) / 255];
  } else if (h < 50) {
    const t = (h - 15) / 35;
    return [(75 + t * 155) / 255, (200 - t * 15) / 255, (190 - t * 110) / 255];
  } else {
    const t = Math.min(1, (h - 50) / 80);
    return [(240 + t * 15) / 255, (175 - t * 75) / 255, (75 - t * 30) / 255];
  }
}

function buildExtrudedBlockGroup(
  block: BlockGeometryData,
  colorMode: 'studio' | 'height'
): THREE.Group {
  const group = new THREE.Group();

  // Note: Three.js Y is vertical up, so map physical (x_east, y_north, z_height) -> (x, z_height, -y_north)
  // 1. Ground AOI Block Plate
  for (const ring of block.aoiRings) {
    if (ring.length < 3) continue;
    const flat: number[] = [];
    for (const [x, y] of ring) flat.push(x, y);
    const tris = earcut(flat);

    const pos: number[] = [];
    for (let t = 0; t < tris.length; t += 3) {
      const i0 = tris[t],
        i1 = tris[t + 1],
        i2 = tris[t + 2];
      pos.push(ring[i0][0], 0.05, -ring[i0][1]);
      pos.push(ring[i1][0], 0.05, -ring[i1][1]);
      pos.push(ring[i2][0], 0.05, -ring[i2][1]);
    }
    const gGeo = new THREE.BufferGeometry();
    gGeo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
    gGeo.computeVertexNormals();
    const gMat = new THREE.MeshStandardMaterial({
      color: 0x1e293b,
      roughness: 0.9,
      metalness: 0.05,
      side: THREE.DoubleSide,
    });
    const gMesh = new THREE.Mesh(gGeo, gMat);
    gMesh.receiveShadow = true;
    group.add(gMesh);

    // Block footprint outline loop
    const linePts = ring.map(([x, y]) => new THREE.Vector3(x, 0.25, -y));
    linePts.push(linePts[0].clone());
    const lGeo = new THREE.BufferGeometry().setFromPoints(linePts);
    const lMat = new THREE.LineBasicMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.7 });
    group.add(new THREE.Line(lGeo, lMat));
  }

  // 2. Combined Buildings Mesh (with vertex colors for zero draw-call overhead!)
  const positions: number[] = [];
  const colors: number[] = [];
  const edgePositions: number[] = [];

  const pushTri = (
    ax: number,
    ay: number,
    az: number,
    bx: number,
    by: number,
    bz: number,
    cx: number,
    cy: number,
    cz: number,
    rgb: [number, number, number]
  ) => {
    positions.push(ax, ay, az, bx, by, bz, cx, cy, cz);
    colors.push(rgb[0], rgb[1], rgb[2], rgb[0], rgb[1], rgb[2], rgb[0], rgb[1], rgb[2]);
  };

  for (const b of block.buildings) {
    const h = b.height;
    const flat: number[] = [];
    const holeIdx: number[] = [];
    const allPts: [number, number][] = [];

    for (let r = 0; r < b.rings.length; r++) {
      const ring = b.rings[r];
      if (r > 0) holeIdx.push(allPts.length);
      for (const pt of ring) {
        flat.push(pt[0], pt[1]);
        allPts.push(pt);
      }
    }
    if (allPts.length < 3) continue;

    const rgb: [number, number, number] =
      colorMode === 'height' ? getHeightRgb(h) : [0.93, 0.95, 0.98];

    const tris = earcut(flat, holeIdx.length > 0 ? holeIdx : undefined, 2);
    for (let t = 0; t < tris.length; t += 3) {
      const p0 = allPts[tris[t]];
      const p1 = allPts[tris[t + 1]];
      const p2 = allPts[tris[t + 2]];
      // Ensure upward normal (+Y)
      const ux = p1[0] - p0[0],
        uz = -p1[1] - -p0[1];
      const vx = p2[0] - p0[0],
        vz = -p2[1] - -p0[1];
      const ny = uz * vx - ux * vz;
      if (ny >= 0) {
        pushTri(p0[0], h, -p0[1], p1[0], h, -p1[1], p2[0], h, -p2[1], rgb);
      } else {
        pushTri(p0[0], h, -p0[1], p2[0], h, -p2[1], p1[0], h, -p1[1], rgb);
      }
    }

    // Side walls + crisp architectural roof & vertical edges
    for (const ring of b.rings) {
      const n = ring.length;
      // Signed area in (x, y) to orient outward wall normals consistently
      let sArea = 0;
      for (let i = 0; i < n; i++) {
        const [x0, y0] = ring[i];
        const [x1, y1] = ring[(i + 1) % n];
        sArea += x0 * y1 - x1 * y0;
      }
      const ccw = sArea > 0;

      for (let i = 0; i < n; i++) {
        const [x0, y0] = ring[i];
        const [x1, y1] = ring[(i + 1) % n];
        const z0 = -y0;
        const z1 = -y1;

        if (ccw) {
          pushTri(x0, 0, z0, x1, 0, z1, x1, h, z1, rgb);
          pushTri(x0, 0, z0, x1, h, z1, x0, h, z0, rgb);
        } else {
          pushTri(x0, 0, z0, x1, h, z1, x1, 0, z1, rgb);
          pushTri(x0, 0, z0, x0, h, z0, x1, h, z1, rgb);
        }

        // Roof edge
        edgePositions.push(x0, h + 0.05, z0, x1, h + 0.05, z1);
        // Base edge
        edgePositions.push(x0, 0.1, z0, x1, 0.1, z1);
        // Vertical corner edge
        edgePositions.push(x0, 0.1, z0, x0, h + 0.05, z0);
      }
    }
  }

  if (positions.length > 0) {
    const bGeo = new THREE.BufferGeometry();
    bGeo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
    bGeo.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3));
    bGeo.computeVertexNormals();

    const bMat = new THREE.MeshStandardMaterial({
      vertexColors: true,
      roughness: 0.62,
      metalness: 0.08,
      side: THREE.DoubleSide,
    });
    const bMesh = new THREE.Mesh(bGeo, bMat);
    bMesh.castShadow = true;
    bMesh.receiveShadow = true;
    group.add(bMesh);
  }

  if (edgePositions.length > 0) {
    const eGeo = new THREE.BufferGeometry();
    eGeo.setAttribute('position', new THREE.Float32BufferAttribute(edgePositions, 3));
    const eMat = new THREE.LineBasicMaterial({
      color: colorMode === 'studio' ? 0x334155 : 0x0f172a,
      transparent: true,
      opacity: 0.42,
    });
    group.add(new THREE.LineSegments(eGeo, eMat));
  }

  return group;
}

export const Block3DViewer: React.FC<Block3DViewerProps> = ({
  sampleIndex,
  metrics15d,
  lang,
  titleBadge,
}) => {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const [block, setBlock] = useState<BlockGeometryData | undefined>(() =>
    blockStore.get(sampleIndex)
  );
  const [colorMode, setColorMode] = useState<'studio' | 'height'>('height');
  const [autoRotate, setAutoRotate] = useState<boolean>(true);

  const sceneRef = useRef<{
    scene: THREE.Scene;
    camera: THREE.PerspectiveCamera;
    controls: OrbitControls;
    modelRoot: THREE.Group;
  } | null>(null);

  useEffect(() => {
    const cached = blockStore.get(sampleIndex);
    if (cached) setBlock(cached);
    else {
      blockStore.ensureBlocks([sampleIndex]).catch(() => {});
    }
    return blockStore.subscribe(() => {
      const b = blockStore.get(sampleIndex);
      if (b) setBlock(b);
    });
  }, [sampleIndex]);

  // Initialize Three.js WebGL Viewport once
  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const width = container.clientWidth || 480;
    const height = container.clientHeight || 340;

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x090d16);

    const camera = new THREE.PerspectiveCamera(38, width / height, 1, 15000);
    camera.position.set(220, 190, 220);

    const renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(width, height);
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    const hemiLight = new THREE.HemisphereLight(0xe2e8f0, 0x1e293b, 1.05);
    scene.add(hemiLight);

    const dirLight = new THREE.DirectionalLight(0xffffff, 1.45);
    dirLight.position.set(260, 420, 180);
    dirLight.castShadow = true;
    dirLight.shadow.mapSize.width = 1024;
    dirLight.shadow.mapSize.height = 1024;
    scene.add(dirLight);

    const fillLight = new THREE.DirectionalLight(0x7dd3fc, 0.4);
    fillLight.position.set(-240, 160, -200);
    scene.add(fillLight);

    const grid = new THREE.GridHelper(1200, 30, 0x1e293b, 0x111827);
    grid.position.y = -0.2;
    scene.add(grid);

    const modelRoot = new THREE.Group();
    scene.add(modelRoot);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.07;
    controls.autoRotate = true;
    controls.autoRotateSpeed = 1.1;
    controls.maxPolarAngle = Math.PI * 0.485;

    sceneRef.current = { scene, camera, controls, modelRoot };

    let frameId = 0;
    const animate = () => {
      frameId = requestAnimationFrame(animate);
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

  useEffect(() => {
    if (sceneRef.current) {
      sceneRef.current.controls.autoRotate = autoRotate;
    }
  }, [autoRotate]);

  // Rebuild 3D block mesh when block or colorMode changes
  useEffect(() => {
    const ctx = sceneRef.current;
    if (!ctx || !block) return;

    while (ctx.modelRoot.children.length > 0) {
      const child = ctx.modelRoot.children[0];
      ctx.modelRoot.remove(child);
    }

    const meshGroup = buildExtrudedBlockGroup(block, colorMode);
    ctx.modelRoot.add(meshGroup);

    // Frame camera nicely to block radius
    const r = Math.max(block.radiusMeters * 1.65, block.maxHeightMeters * 1.4, 85);
    ctx.camera.position.set(r * 0.92, r * 0.78, r * 0.92);
    ctx.controls.target.set(0, Math.min(block.maxHeightMeters * 0.25, 25), 0);
    ctx.controls.update();
  }, [block, colorMode]);

  const resetCamera = () => {
    const ctx = sceneRef.current;
    if (!ctx || !block) return;
    const r = Math.max(block.radiusMeters * 1.65, block.maxHeightMeters * 1.4, 85);
    ctx.camera.position.set(r * 0.92, r * 0.78, r * 0.92);
    ctx.controls.target.set(0, Math.min(block.maxHeightMeters * 0.25, 25), 0);
    ctx.controls.update();
  };

  return (
    <div className="relative w-full h-full min-h-[300px] rounded-xl overflow-hidden border border-slate-800 bg-[#090d16] flex flex-col">
      {/* Top Floating HUD */}
      <div className="absolute top-2.5 left-3 right-3 z-10 flex items-start justify-between gap-2 pointer-events-none">
        <div className="bg-slate-900/85 backdrop-blur-md border border-slate-700/70 rounded-lg px-3 py-1.5 pointer-events-auto shadow-lg">
          <div className="flex items-center gap-2">
            {titleBadge && (
              <span className="px-1.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider rounded bg-sky-500/20 text-sky-300 border border-sky-500/30">
                {titleBadge}
              </span>
            )}
            <span className="text-xs font-semibold text-slate-100">
              AOI #{block ? block.aoiId : '...'}
            </span>
            <span className="text-[11px] text-slate-400">
              ({lang === 'en' ? 'Sample' : '样本'} #{sampleIndex})
            </span>
          </div>
          {block && (
            <div className="text-[11px] text-slate-400 mt-0.5 flex flex-wrap gap-x-3">
              <span>
                {block.buildings.length} {lang === 'en' ? 'bldgs' : '栋建筑'}
              </span>
              {metrics15d && (
                <>
                  <span>FAR {metrics15d[2].toFixed(2)}</span>
                  <span>BCR {metrics15d[1].toFixed(2)}</span>
                  <span>WAH {metrics15d[6].toFixed(1)}m</span>
                </>
              )}
              <span className="text-slate-500">
                {block.lat.toFixed(4)}°N, {Math.abs(block.lon).toFixed(4)}°W
              </span>
            </div>
          )}
        </div>

        {/* Interactive 3D Controls */}
        <div className="flex items-center gap-1.5 pointer-events-auto">
          <button
            onClick={() => setColorMode((m) => (m === 'height' ? 'studio' : 'height'))}
            title={lang === 'en' ? 'Toggle Studio White / Height Color' : '切换白模 / 高度设色'}
            className="p-1.5 rounded-lg bg-slate-900/85 hover:bg-slate-800 border border-slate-700/70 text-slate-300 hover:text-white transition cursor-pointer"
          >
            <Palette className="w-3.5 h-3.5" />
          </button>
          <button
            onClick={() => setAutoRotate((r) => !r)}
            title={lang === 'en' ? 'Toggle Auto-Orbit' : '自动旋转'}
            className={`p-1.5 rounded-lg border transition cursor-pointer ${
              autoRotate
                ? 'bg-sky-500/20 border-sky-500/50 text-sky-300'
                : 'bg-slate-900/85 border-slate-700/70 text-slate-400 hover:text-white'
            }`}
          >
            <RefreshCw className="w-3.5 h-3.5" />
          </button>
          <button
            onClick={resetCamera}
            title={lang === 'en' ? 'Reset View' : '重置视角'}
            className="p-1.5 rounded-lg bg-slate-900/85 hover:bg-slate-800 border border-slate-700/70 text-slate-300 hover:text-white transition cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
          </button>
          {block && (
            <button
              onClick={() => triggerObjDownload(block)}
              title={lang === 'en' ? 'Download 3D .OBJ Model' : '导出三维 .OBJ 模型'}
              className="flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-emerald-500/20 hover:bg-emerald-500/30 border border-emerald-500/40 text-emerald-300 text-xs font-medium transition cursor-pointer"
            >
              <Download className="w-3.5 h-3.5" />
              <span>.OBJ</span>
            </button>
          )}
        </div>
      </div>

      {/* Three.js Canvas Mount */}
      <div ref={mountRef} className="w-full flex-1 min-h-[280px] cursor-grab active:cursor-grabbing" />

      {/* Bottom Height Legend */}
      {colorMode === 'height' && (
        <div className="absolute bottom-2.5 left-3 z-10 flex items-center gap-2 bg-slate-900/80 backdrop-blur px-2.5 py-1 rounded-md border border-slate-800 text-[10px] text-slate-300 pointer-events-none">
          <Layers className="w-3 h-3 text-sky-400" />
          <span>{lang === 'en' ? 'Height:' : '建筑高度:'}</span>
          <span className="inline-flex items-center gap-1">
            <span className="w-2 h-2 rounded-full bg-sky-400" /> &lt;15m
          </span>
          <span className="inline-flex items-center gap-1">
            <span className="w-2 h-2 rounded-full bg-teal-400" /> 15–50m
          </span>
          <span className="inline-flex items-center gap-1">
            <span className="w-2 h-2 rounded-full bg-amber-400" /> &gt;50m
          </span>
        </div>
      )}
    </div>
  );
};
