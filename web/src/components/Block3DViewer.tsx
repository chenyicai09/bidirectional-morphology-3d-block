import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import earcut from 'earcut';
import { Download, Layers, Palette, RotateCcw, RefreshCw } from 'lucide-react';
import { blockStore, triggerObjDownload } from '../lib/blockStore';
import type { BlockGeometryData } from '../types';

export type StudioRenderStyle = 'wireframe' | 'studio' | 'height';

interface Block3DViewerProps {
  sampleIndex: number;
  metrics15d?: number[];
  titleBadge?: string;
  /** Frameless floating hero mode (transparent background, turntable arc & XYZ gizmo, no border card) */
  framelessTurntable?: boolean;
  renderStyleOverride?: StudioRenderStyle;
  autoRotateOverride?: boolean;
}

function getArchitecturalHeightRgb(h: number): [number, number, number] {
  // Refined architectural monochrome/charcoal-to-alabaster gradient
  const t = Math.max(0, Math.min(1, h / 70));
  const v = 0.92 - t * 0.56; // Taller towers -> deeper architectural charcoal
  return [v, v + 0.01, v + 0.025];
}

function buildExtrudedBlockGroup(
  block: BlockGeometryData,
  style: StudioRenderStyle
): THREE.Group {
  const group = new THREE.Group();

  // 1. Soft Ground Block Footprint Plate & Ink Outline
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
    const gMat = new THREE.MeshBasicMaterial({
      color: 0x111317,
      transparent: true,
      opacity: style === 'wireframe' ? 0.055 : 0.09,
      side: THREE.DoubleSide,
      depthWrite: false,
    });
    group.add(new THREE.Mesh(gGeo, gMat));

    const linePts = ring.map(([x, y]) => new THREE.Vector3(x, 0.22, -y));
    linePts.push(linePts[0].clone());
    const lGeo = new THREE.BufferGeometry().setFromPoints(linePts);
    const lMat = new THREE.LineBasicMaterial({
      color: 0x111317,
      transparent: true,
      opacity: 0.55,
    });
    group.add(new THREE.Line(lGeo, lMat));
  }

  // 2. Combined Buildings Mesh + Crisp Ink-Black Architectural Edges
  const positions: number[] = [];
  const colors: number[] = [];
  const edgePositions: number[] = [];
  const hiddenEdgePositions: number[] = [];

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
      style === 'height' ? getArchitecturalHeightRgb(h) : [0.95, 0.96, 0.97];

    const tris = earcut(flat, holeIdx.length > 0 ? holeIdx : undefined, 2);
    for (let t = 0; t < tris.length; t += 3) {
      const p0 = allPts[tris[t]];
      const p1 = allPts[tris[t + 1]];
      const p2 = allPts[tris[t + 2]];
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

    for (const ring of b.rings) {
      const n = ring.length;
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

        edgePositions.push(x0, h + 0.06, z0, x1, h + 0.06, z1);
        edgePositions.push(x0, 0.1, z0, x0, h + 0.06, z0);
        hiddenEdgePositions.push(x0, 0.1, z0, x1, 0.1, z1);
      }
    }
  }

  if (positions.length > 0) {
    const bGeo = new THREE.BufferGeometry();
    bGeo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
    bGeo.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3));
    bGeo.computeVertexNormals();

    const bMat =
      style === 'wireframe'
        ? new THREE.MeshPhysicalMaterial({
            color: 0xf4f6f9,
            roughness: 0.35,
            metalness: 0.02,
            transparent: true,
            opacity: 0.36,
            depthWrite: false,
            side: THREE.DoubleSide,
          })
        : new THREE.MeshStandardMaterial({
            vertexColors: true,
            roughness: 0.72,
            metalness: 0.04,
            side: THREE.DoubleSide,
          });
    const bMesh = new THREE.Mesh(bGeo, bMat);
    bMesh.castShadow = true;
    bMesh.receiveShadow = true;
    group.add(bMesh);
  }

  // Faint x-ray base edges (just like the faint inner cube lines in the reference image!)
  if (hiddenEdgePositions.length > 0) {
    const hGeo = new THREE.BufferGeometry();
    hGeo.setAttribute('position', new THREE.Float32BufferAttribute(hiddenEdgePositions, 3));
    const hMat = new THREE.LineBasicMaterial({
      color: 0x111317,
      transparent: true,
      opacity: style === 'wireframe' ? 0.24 : 0.35,
    });
    group.add(new THREE.LineSegments(hGeo, hMat));
  }

  // Crisp ink-black primary architectural edges
  if (edgePositions.length > 0) {
    const eGeo = new THREE.BufferGeometry();
    eGeo.setAttribute('position', new THREE.Float32BufferAttribute(edgePositions, 3));
    const eMat = new THREE.LineBasicMaterial({
      color: 0x111317,
      transparent: true,
      opacity: style === 'wireframe' ? 0.92 : 0.78,
    });
    group.add(new THREE.LineSegments(eGeo, eMat));
  }

  return group;
}

export const Block3DViewer: React.FC<Block3DViewerProps> = ({
  sampleIndex,
  metrics15d,
  titleBadge,
  framelessTurntable = false,
  renderStyleOverride,
  autoRotateOverride,
}) => {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const [block, setBlock] = useState<BlockGeometryData | undefined>(() =>
    blockStore.get(sampleIndex)
  );
  const [renderStyle, setRenderStyle] = useState<StudioRenderStyle>('wireframe');
  const [autoRotate, setAutoRotate] = useState<boolean>(true);
  const [azimuthDeg, setAzimuthDeg] = useState<number>(35);

  const effectiveStyle = renderStyleOverride ?? renderStyle;
  const effectiveRotate = autoRotateOverride ?? autoRotate;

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

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const width = container.clientWidth || 480;
    const height = container.clientHeight || 360;

    const scene = new THREE.Scene();

    const camera = new THREE.PerspectiveCamera(35, width / height, 1, 15000);
    camera.position.set(220, 185, 220);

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

    const hemiLight = new THREE.HemisphereLight(0xffffff, 0x9ca3af, 1.25);
    scene.add(hemiLight);

    const dirLight = new THREE.DirectionalLight(0xffffff, 1.15);
    dirLight.position.set(260, 420, 180);
    scene.add(dirLight);

    const fillLight = new THREE.DirectionalLight(0xd1d5db, 0.45);
    fillLight.position.set(-240, 160, -200);
    scene.add(fillLight);

    const modelRoot = new THREE.Group();
    scene.add(modelRoot);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.07;
    controls.autoRotate = true;
    controls.autoRotateSpeed = 0.95;
    controls.maxPolarAngle = Math.PI * 0.47;

    sceneRef.current = { scene, camera, controls, modelRoot };

    let frameId = 0;
    let tick = 0;
    const animate = () => {
      frameId = requestAnimationFrame(animate);
      controls.update();
      renderer.render(scene, camera);
      tick++;
      if (tick % 4 === 0) {
        const rad = controls.getAzimuthalAngle();
        const deg = Math.round((((rad * 180) / Math.PI) % 360 + 360) % 360);
        setAzimuthDeg(deg);
      }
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
      sceneRef.current.controls.autoRotate = effectiveRotate;
    }
  }, [effectiveRotate]);

  useEffect(() => {
    const ctx = sceneRef.current;
    if (!ctx || !block) return;

    while (ctx.modelRoot.children.length > 0) {
      const child = ctx.modelRoot.children[0];
      ctx.modelRoot.remove(child);
    }

    const meshGroup = buildExtrudedBlockGroup(block, effectiveStyle);
    ctx.modelRoot.add(meshGroup);

    const r = Math.max(block.radiusMeters * 1.62, block.maxHeightMeters * 1.4, 85);
    ctx.camera.position.set(r * 0.92, r * 0.74, r * 0.92);
    ctx.controls.target.set(0, Math.min(block.maxHeightMeters * 0.24, 24), 0);
    ctx.controls.update();
  }, [block, effectiveStyle]);

  const resetCamera = () => {
    const ctx = sceneRef.current;
    if (!ctx || !block) return;
    const r = Math.max(block.radiusMeters * 1.62, block.maxHeightMeters * 1.4, 85);
    ctx.camera.position.set(r * 0.92, r * 0.74, r * 0.92);
    ctx.controls.target.set(0, Math.min(block.maxHeightMeters * 0.24, 24), 0);
    ctx.controls.update();
  };

  if (framelessTurntable) {
    // Compute rotating active segment along bottom turntable ellipse arc
    const arcCenterDeg = 90 + Math.sin((azimuthDeg * Math.PI) / 180) * 32;
    const a0 = ((arcCenterDeg - 13) * Math.PI) / 180;
    const a1 = ((arcCenterDeg + 13) * Math.PI) / 180;
    const rx = 200,
      ry = 58,
      cx = 230,
      cy = 62;
    const x0 = cx + rx * Math.cos(a0);
    const y0 = cy + ry * Math.sin(a0);
    const x1 = cx + rx * Math.cos(a1);
    const y1 = cy + ry * Math.sin(a1);

    return (
      <div className="relative w-full h-full flex flex-col items-center justify-center select-none">
        {/* Soft studio contact shadow beneath the floating 3D city block */}
        <div
          className="pointer-events-none absolute w-[54%] h-14 rounded-full blur-2xl opacity-30 bg-[#111317]"
          style={{ bottom: '20%' }}
        />

        {/* Transparent Floating WebGL Canvas */}
        <div
          ref={mountRef}
          className="w-full flex-1 min-h-[300px] z-10 cursor-grab active:cursor-grabbing"
        />

        {/* Reference-Image Homage: Thin Orbital Turntable Arc + Rotation 35° + XYZ Axis Gizmo */}
        <div className="pointer-events-none relative w-full max-w-[460px] h-32 -mt-12 z-20 flex flex-col items-center">
          <svg viewBox="0 0 460 130" className="w-full h-24 overflow-visible">
            {/* Hairline full bottom orbital arc */}
            <path
              d={`M ${cx - rx} ${cy} A ${rx} ${ry} 0 0 0 ${cx + rx} ${cy}`}
              fill="none"
              stroke="rgba(17, 19, 23, 0.34)"
              strokeWidth="1.15"
            />
            {/* Thick solid black active azimuth indicator segment */}
            <path
              d={`M ${x0.toFixed(1)} ${y0.toFixed(1)} A ${rx} ${ry} 0 0 0 ${x1.toFixed(1)} ${y1.toFixed(1)}`}
              fill="none"
              stroke="#111317"
              strokeWidth="3.6"
              strokeLinecap="butt"
            />

            {/* Miniature X-Y-Z Axis Gizmo (bottom-left of turntable, exact match to reference image!) */}
            <g transform="translate(68, 115)">
              <line x1="0" y1="0" x2="0" y2="-15" stroke="rgba(17,19,23,0.38)" strokeWidth="1.1" />
              <line x1="0" y1="0" x2="-13" y2="8" stroke="rgba(17,19,23,0.38)" strokeWidth="1.1" />
              <line x1="0" y1="0" x2="13" y2="8" stroke="#111317" strokeWidth="1.8" />
              <circle cx="0" cy="0" r="1.8" fill="#111317" />
              <text x="-3" y="-20" fontSize="9" fill="#6E747C" fontWeight="600">
                Y
              </text>
              <text x="-23" y="13" fontSize="9" fill="#6E747C" fontWeight="600">
                X
              </text>
              <text x="17" y="13" fontSize="9" fill="#111317" fontWeight="700">
                Z
              </text>
            </g>
          </svg>

          <div className="mt-1 text-center">
            <div className="text-[11px] font-medium text-[#6C727A] tracking-wide">Rotation</div>
            <div className="text-2xl font-normal tracking-tight text-[#111317] leading-tight">
              {azimuthDeg}°
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="relative w-full h-full min-h-[300px] overflow-hidden border border-[#111317]/20 bg-[#D2D6DC]/65 flex flex-col">
      <div className="absolute top-2.5 left-3 right-3 z-10 flex items-start justify-between gap-2 pointer-events-none">
        <div className="bg-[#DCE0E5]/90 backdrop-blur-md border border-[#111317]/20 px-3 py-1.5 pointer-events-auto">
          <div className="flex items-center gap-2">
            {titleBadge && (
              <span className="px-1.5 py-0.5 text-[10px] font-bold uppercase tracking-wider bg-[#111317] text-white">
                {titleBadge}
              </span>
            )}
            <span className="text-xs font-bold text-[#111317]">
              AOI #{block ? block.aoiId : '...'}
            </span>
            <span className="text-[11px] text-[#5C626A]">(Sample #{sampleIndex})</span>
          </div>
          {block && (
            <div className="text-[11px] text-[#4E545C] mt-0.5 flex flex-wrap gap-x-3 font-mono">
              <span>{block.buildings.length} bldgs</span>
              {metrics15d && (
                <>
                  <span>FAR {metrics15d[2].toFixed(2)}</span>
                  <span>BCR {metrics15d[1].toFixed(2)}</span>
                  <span>WAH {metrics15d[6].toFixed(1)}m</span>
                </>
              )}
              <span className="text-[#6E747C]">
                {block.lat.toFixed(4)}°N, {Math.abs(block.lon).toFixed(4)}°W
              </span>
            </div>
          )}
        </div>

        <div className="flex items-center gap-1 pointer-events-auto">
          <button
            onClick={() =>
              setRenderStyle((m) =>
                m === 'wireframe' ? 'studio' : m === 'studio' ? 'height' : 'wireframe'
              )
            }
            title="Cycle Wireframe / Plaster / Height Tone"
            className="p-1.5 bg-[#DCE0E5]/90 hover:bg-[#111317] hover:text-white border border-[#111317]/25 text-[#111317] transition cursor-pointer"
          >
            <Palette className="w-3.5 h-3.5" />
          </button>
          <button
            onClick={() => setAutoRotate((r) => !r)}
            title="Toggle Auto-Orbit"
            className={`p-1.5 border transition cursor-pointer ${
              effectiveRotate
                ? 'bg-[#111317] border-[#111317] text-white'
                : 'bg-[#DCE0E5]/90 border-[#111317]/25 text-[#111317] hover:bg-[#111317] hover:text-white'
            }`}
          >
            <RefreshCw className="w-3.5 h-3.5" />
          </button>
          <button
            onClick={resetCamera}
            title="Reset View"
            className="p-1.5 bg-[#DCE0E5]/90 hover:bg-[#111317] hover:text-white border border-[#111317]/25 text-[#111317] transition cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
          </button>
          {block && (
            <button
              onClick={() => triggerObjDownload(block)}
              title="Download 3D .OBJ Model"
              className="flex items-center gap-1 px-2.5 py-1.5 bg-[#111317] hover:bg-[#272B33] text-white text-xs font-semibold transition cursor-pointer"
            >
              <Download className="w-3.5 h-3.5" />
              <span>.OBJ</span>
            </button>
          )}
        </div>
      </div>

      <div ref={mountRef} className="w-full flex-1 min-h-[280px] cursor-grab active:cursor-grabbing" />

      {effectiveStyle === 'height' && (
        <div className="absolute bottom-2.5 left-3 z-10 flex items-center gap-2 bg-[#DCE0E5]/90 backdrop-blur px-2.5 py-1 border border-[#111317]/20 text-[10px] text-[#111317] pointer-events-none">
          <Layers className="w-3 h-3" />
          <span>Height Tone:</span>
          <span className="inline-flex items-center gap-1">
            <span className="w-2 h-2 border border-[#111317]/40 bg-[#EBEEF2]" /> Low
          </span>
          <span className="inline-flex items-center gap-1">
            <span className="w-2 h-2 bg-[#9AA0A8]" /> Mid
          </span>
          <span className="inline-flex items-center gap-1">
            <span className="w-2 h-2 bg-[#373B42]" /> High
          </span>
        </div>
      )}
    </div>
  );
};
