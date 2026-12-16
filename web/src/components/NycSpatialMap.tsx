import React, { useEffect, useRef, useState } from 'react';
import { Compass, RotateCcw, ZoomIn, ZoomOut } from 'lucide-react';
import type { IndicatorMeta, RetrievalItem, SomModelData } from '../types';

interface NycSpatialMapProps {
  locations: Float32Array; // N * 2 (lon, lat)
  metrics15d: Float32Array; // N * 15
  bmus: Uint8Array; // N
  som: SomModelData;
  indicators: IndicatorMeta[];
  aoiIds: number[];
  targetSampleIndex: number; // -1 if custom sliders
  retrievedItems: RetrievalItem[];
  onSelectSample: (sampleIndex: number) => void;
  lang: 'en' | 'zh';
}

export const NycSpatialMap: React.FC<NycSpatialMapProps> = ({
  locations,
  metrics15d,
  bmus,
  som,
  indicators,
  aoiIds,
  targetSampleIndex,
  retrievedItems,
  onSelectSample,
  lang,
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [colorBy, setColorBy] = useState<'som' | number>('som'); // 'som' or indicator index 0..14
  const [zoom, setZoom] = useState<number>(1);
  const [pan, setPan] = useState<[number, number]>([0, 0]);
  const [hoveredIdx, setHoveredIdx] = useState<number>(-1);
  const dragRef = useRef<{ dragging: boolean; startX: number; startY: number; pan0: [number, number] }>({
    dragging: false,
    startX: 0,
    startY: 0,
    pan0: [0, 0],
  });

  // NYC bounding box from dataset: lon [-74.042, -73.728], lat [40.552, 40.873]
  const lonMin = -74.045,
    lonMax = -73.725;
  const latMin = 40.55,
    latMax = 40.875;
  const cosLat = Math.cos((40.71 * Math.PI) / 180);

  const projectToCanvas = (
    lon: number,
    lat: number,
    w: number,
    h: number
  ): [number, number] => {
    const spanX = (lonMax - lonMin) * cosLat;
    const spanY = latMax - latMin;
    const pad = 18;
    const baseScale = Math.min((w - 2 * pad) / spanX, (h - 2 * pad) / spanY) * zoom;
    const cxLon = 0.5 * (lonMin + lonMax);
    const cyLat = 0.5 * (latMin + latMax);
    const sx = w * 0.5 + (lon - cxLon) * cosLat * baseScale + pan[0];
    const sy = h * 0.5 - (lat - cyLat) * baseScale + pan[1];
    return [sx, sy];
  };

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const w = rect.width || 420;
    const h = rect.height || 360;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = w * dpr;
    canvas.height = h * dpr;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    ctx.save();
    ctx.scale(dpr, dpr);
    ctx.fillStyle = '#070b14';
    ctx.fillRect(0, 0, w, h);

    const N = aoiIds.length;
    const somRgbStrings = som.rgbColors.map(
      ([r, g, b]) =>
        `rgba(${Math.round(r * 255)},${Math.round(g * 255)},${Math.round(b * 255)},0.78)`
    );

    let p05 = 0,
      p95 = 1;
    if (typeof colorBy === 'number') {
      p05 = indicators[colorBy].p05;
      p95 = Math.max(indicators[colorBy].p95, p05 + 1e-6);
    }

    const ptRadius = Math.max(1.25, Math.min(3.4, 1.35 * Math.sqrt(zoom)));

    for (let i = 0; i < N; i++) {
      const lon = locations[i * 2];
      const lat = locations[i * 2 + 1];
      const [sx, sy] = projectToCanvas(lon, lat, w, h);
      if (sx < -4 || sx > w + 4 || sy < -4 || sy > h + 4) continue;

      if (colorBy === 'som') {
        ctx.fillStyle = somRgbStrings[bmus[i]];
      } else {
        const val = metrics15d[i * 15 + colorBy];
        const t = Math.max(0, Math.min(1, (val - p05) / (p95 - p05)));
        const r = Math.round(35 + t * 220);
        const g = Math.round(110 + (1 - Math.abs(t - 0.5) * 2) * 120);
        const b = Math.round(235 - t * 195);
        ctx.fillStyle = `rgba(${r},${g},${b},0.82)`;
      }
      ctx.fillRect(sx - ptRadius * 0.5, sy - ptRadius * 0.5, ptRadius, ptRadius);
    }

    // Draw Top-K Retrieved Similar Blocks
    for (let r = retrievedItems.length - 1; r >= 0; r--) {
      const item = retrievedItems[r];
      const idx = item.sampleIndex;
      const [sx, sy] = projectToCanvas(locations[idx * 2], locations[idx * 2 + 1], w, h);

      ctx.beginPath();
      ctx.arc(sx, sy, 6.5, 0, Math.PI * 2);
      ctx.fillStyle = '#0ea5e9';
      ctx.fill();
      ctx.lineWidth = 1.8;
      ctx.strokeStyle = '#ffffff';
      ctx.stroke();

      ctx.fillStyle = '#ffffff';
      ctx.font = 'bold 9px ui-monospace, monospace';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(String(item.rank), sx, sy + 0.5);
    }

    // Draw Target Block (Crimson beacon)
    if (targetSampleIndex >= 0 && targetSampleIndex < N) {
      const [tx, ty] = projectToCanvas(
        locations[targetSampleIndex * 2],
        locations[targetSampleIndex * 2 + 1],
        w,
        h
      );
      ctx.beginPath();
      ctx.arc(tx, ty, 12, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(244, 63, 94, 0.28)';
      ctx.fill();

      ctx.beginPath();
      ctx.arc(tx, ty, 6, 0, Math.PI * 2);
      ctx.fillStyle = '#f43f5e';
      ctx.fill();
      ctx.lineWidth = 2;
      ctx.strokeStyle = '#ffffff';
      ctx.stroke();
    }

    // Hovered block ring
    if (hoveredIdx >= 0) {
      const [hx, hy] = projectToCanvas(
        locations[hoveredIdx * 2],
        locations[hoveredIdx * 2 + 1],
        w,
        h
      );
      ctx.beginPath();
      ctx.arc(hx, hy, 7, 0, Math.PI * 2);
      ctx.strokeStyle = '#fde047';
      ctx.lineWidth = 2;
      ctx.stroke();
    }

    ctx.restore();
  }, [locations, metrics15d, bmus, som, indicators, aoiIds, colorBy, zoom, pan, targetSampleIndex, retrievedItems, hoveredIdx]);

  const findNearestBlock = (clientX: number, clientY: number): number => {
    const canvas = canvasRef.current;
    if (!canvas) return -1;
    const rect = canvas.getBoundingClientRect();
    const mx = clientX - rect.left;
    const my = clientY - rect.top;
    const w = rect.width;
    const h = rect.height;
    let bestIdx = -1;
    let bestD2 = 12 * 12; // 12px hit radius
    const N = aoiIds.length;
    for (let i = 0; i < N; i++) {
      const [sx, sy] = projectToCanvas(locations[i * 2], locations[i * 2 + 1], w, h);
      const d2 = (sx - mx) * (sx - mx) + (sy - my) * (sy - my);
      if (d2 < bestD2) {
        bestD2 = d2;
        bestIdx = i;
      }
    }
    return bestIdx;
  };

  return (
    <div className="rounded-xl border border-slate-800 bg-slate-900/60 p-3.5 flex flex-col gap-2.5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <Compass className="w-4 h-4 text-sky-400" />
          <h3 className="text-xs font-semibold text-white">
            {lang === 'en'
              ? 'NYC Spatial Distribution (14,248 Blocks)'
              : '纽约市 14,248 个三维街区空间分布联动图'}
          </h3>
        </div>

        <div className="flex items-center gap-1.5">
          <select
            value={colorBy}
            onChange={(e) =>
              setColorBy(e.target.value === 'som' ? 'som' : Number(e.target.value))
            }
            className="bg-slate-950 border border-slate-700 rounded-lg px-2 py-1 text-[11px] text-slate-200 focus:outline-none focus:border-sky-500"
          >
            <option value="som">
              {lang === 'en' ? `Color: ${som.id} Cluster RGB` : `着色: ${som.id} 聚类色彩`}
            </option>
            {indicators.map((ind) => (
              <option key={ind.id} value={ind.index}>
                {ind.id} — {lang === 'en' ? ind.name : ind.nameZh}
              </option>
            ))}
          </select>

          <button
            onClick={() => setZoom((z) => Math.min(8, z * 1.4))}
            className="p-1 rounded bg-slate-950 border border-slate-800 text-slate-300 hover:text-white cursor-pointer"
            title="Zoom In"
          >
            <ZoomIn className="w-3.5 h-3.5" />
          </button>
          <button
            onClick={() => setZoom((z) => Math.max(1, z / 1.4))}
            className="p-1 rounded bg-slate-950 border border-slate-800 text-slate-300 hover:text-white cursor-pointer"
            title="Zoom Out"
          >
            <ZoomOut className="w-3.5 h-3.5" />
          </button>
          <button
            onClick={() => {
              setZoom(1);
              setPan([0, 0]);
            }}
            className="p-1 rounded bg-slate-950 border border-slate-800 text-slate-300 hover:text-white cursor-pointer"
            title="Reset Map"
          >
            <RotateCcw className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      <div className="relative w-full h-[290px] rounded-lg overflow-hidden border border-slate-800 bg-[#070b14]">
        <canvas
          ref={canvasRef}
          onMouseDown={(e) => {
            dragRef.current = {
              dragging: true,
              startX: e.clientX,
              startY: e.clientY,
              pan0: [...pan],
            };
          }}
          onMouseMove={(e) => {
            if (dragRef.current.dragging) {
              const dx = e.clientX - dragRef.current.startX;
              const dy = e.clientY - dragRef.current.startY;
              setPan([dragRef.current.pan0[0] + dx, dragRef.current.pan0[1] + dy]);
            } else {
              setHoveredIdx(findNearestBlock(e.clientX, e.clientY));
            }
          }}
          onMouseUp={(e) => {
            const moved =
              Math.hypot(e.clientX - dragRef.current.startX, e.clientY - dragRef.current.startY) > 4;
            dragRef.current.dragging = false;
            if (!moved) {
              const hit = findNearestBlock(e.clientX, e.clientY);
              if (hit >= 0) onSelectSample(hit);
            }
          }}
          onMouseLeave={() => {
            dragRef.current.dragging = false;
            setHoveredIdx(-1);
          }}
          onWheel={(e) => {
            e.preventDefault();
            const factor = e.deltaY < 0 ? 1.18 : 1 / 1.18;
            setZoom((z) => Math.max(1, Math.min(10, z * factor)));
          }}
          className="w-full h-full block cursor-crosshair"
        />

        {/* Legend & Hover Tooltip */}
        <div className="absolute bottom-2 left-2.5 right-2.5 flex items-center justify-between pointer-events-none text-[10px]">
          <div className="flex items-center gap-3 bg-slate-900/85 backdrop-blur px-2.5 py-1 rounded border border-slate-800 text-slate-300">
            <span className="inline-flex items-center gap-1">
              <span className="w-2.5 h-2.5 rounded-full bg-rose-500 border border-white" />
              {lang === 'en' ? 'Target' : '目标街区'}
            </span>
            <span className="inline-flex items-center gap-1">
              <span className="w-2.5 h-2.5 rounded-full bg-sky-500 border border-white" />
              {lang === 'en' ? 'Retrieved Top-K' : '检索相似街区'}
            </span>
          </div>

          {hoveredIdx >= 0 && (
            <div className="bg-slate-900/90 backdrop-blur px-2.5 py-1 rounded border border-amber-500/40 text-amber-200 font-mono">
              AOI #{aoiIds[hoveredIdx]} | FAR {metrics15d[hoveredIdx * 15 + 2].toFixed(2)} | MaxH{' '}
              {metrics15d[hoveredIdx * 15 + 0].toFixed(0)}m
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
