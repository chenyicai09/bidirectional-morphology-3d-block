import React, { useEffect, useRef, useState } from 'react';
import { RotateCcw, ZoomIn, ZoomOut } from 'lucide-react';
import type { IndicatorMeta, RetrievalItem, SomModelData } from '../types';

interface NycSpatialMapProps {
  locations: Float32Array;
  metrics15d: Float32Array;
  bmus: Uint8Array;
  som: SomModelData;
  indicators: IndicatorMeta[];
  aoiIds: number[];
  targetSampleIndex: number;
  retrievedItems: RetrievalItem[];
  onSelectSample: (sampleIndex: number) => void;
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
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [colorBy, setColorBy] = useState<'som' | number>('som');
  const [zoom, setZoom] = useState<number>(1);
  const [pan, setPan] = useState<[number, number]>([0, 0]);
  const [hoveredIdx, setHoveredIdx] = useState<number>(-1);
  const dragRef = useRef<{ dragging: boolean; startX: number; startY: number; pan0: [number, number] }>({
    dragging: false,
    startX: 0,
    startY: 0,
    pan0: [0, 0],
  });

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
    ctx.fillStyle = '#CFD3D9';
    ctx.fillRect(0, 0, w, h);

    const N = aoiIds.length;
    let p05 = 0,
      p95 = 1;
    if (typeof colorBy === 'number') {
      p05 = indicators[colorBy].p05;
      p95 = Math.max(indicators[colorBy].p95, p05 + 1e-6);
    }

    const ptRadius = Math.max(1.25, Math.min(3.2, 1.3 * Math.sqrt(zoom)));

    for (let i = 0; i < N; i++) {
      const lon = locations[i * 2];
      const lat = locations[i * 2 + 1];
      const [sx, sy] = projectToCanvas(lon, lat, w, h);
      if (sx < -4 || sx > w + 4 || sy < -4 || sy > h + 4) continue;

      if (colorBy === 'som') {
        const [r, g, b] = som.rgbColors[bmus[i]];
        const gray = Math.round(45 + (r + g + b) * 40);
        ctx.fillStyle = `rgba(${gray},${gray + 2},${gray + 4},0.55)`;
      } else {
        const val = metrics15d[i * 15 + colorBy];
        const t = Math.max(0, Math.min(1, (val - p05) / (p95 - p05)));
        const v = Math.round(180 - t * 155);
        ctx.fillStyle = `rgba(${v},${v},${v + 4},0.78)`;
      }
      ctx.fillRect(sx - ptRadius * 0.5, sy - ptRadius * 0.5, ptRadius, ptRadius);
    }

    // Retrieved Top-K pins
    for (let r = retrievedItems.length - 1; r >= 0; r--) {
      const item = retrievedItems[r];
      const idx = item.sampleIndex;
      const [sx, sy] = projectToCanvas(locations[idx * 2], locations[idx * 2 + 1], w, h);

      ctx.beginPath();
      ctx.arc(sx, sy, 6.5, 0, Math.PI * 2);
      ctx.fillStyle = '#FFFFFF';
      ctx.fill();
      ctx.lineWidth = 1.6;
      ctx.strokeStyle = '#111317';
      ctx.stroke();

      ctx.fillStyle = '#111317';
      ctx.font = 'bold 9px ui-monospace, monospace';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(String(item.rank), sx, sy + 0.5);
    }

    // Target Block (Solid Ink Black beacon)
    if (targetSampleIndex >= 0 && targetSampleIndex < N) {
      const [tx, ty] = projectToCanvas(
        locations[targetSampleIndex * 2],
        locations[targetSampleIndex * 2 + 1],
        w,
        h
      );
      ctx.beginPath();
      ctx.arc(tx, ty, 12, 0, Math.PI * 2);
      ctx.strokeStyle = 'rgba(17, 19, 23, 0.45)';
      ctx.lineWidth = 1.2;
      ctx.stroke();

      ctx.beginPath();
      ctx.arc(tx, ty, 6, 0, Math.PI * 2);
      ctx.fillStyle = '#111317';
      ctx.fill();
      ctx.lineWidth = 1.8;
      ctx.strokeStyle = '#FFFFFF';
      ctx.stroke();
    }

    if (hoveredIdx >= 0) {
      const [hx, hy] = projectToCanvas(
        locations[hoveredIdx * 2],
        locations[hoveredIdx * 2 + 1],
        w,
        h
      );
      ctx.beginPath();
      ctx.arc(hx, hy, 7.5, 0, Math.PI * 2);
      ctx.strokeStyle = '#111317';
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
    let bestD2 = 12 * 12;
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
    <div className="border border-[#111317]/22 bg-[#D6DAE0]/55 p-3.5 flex flex-col gap-2.5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h3 className="text-xs font-bold uppercase tracking-wider text-[#111317]">
          NYC Fabric (14,248 Blocks)
        </h3>

        <div className="flex items-center gap-1">
          <select
            value={colorBy}
            onChange={(e) =>
              setColorBy(e.target.value === 'som' ? 'som' : Number(e.target.value))
            }
            className="bg-[#DCE0E5] border border-[#111317]/28 px-2 py-1 text-[11px] text-[#111317] focus:outline-none"
          >
            <option value="som">Tone: {som.id} Cluster</option>
            {indicators.map((ind) => (
              <option key={ind.id} value={ind.index}>
                {ind.id} — {ind.name}
              </option>
            ))}
          </select>

          <button
            onClick={() => setZoom((z) => Math.min(8, z * 1.4))}
            className="p-1 bg-[#DCE0E5] border border-[#111317]/25 text-[#111317] hover:bg-[#111317] hover:text-white cursor-pointer"
            title="Zoom In"
          >
            <ZoomIn className="w-3.5 h-3.5" />
          </button>
          <button
            onClick={() => setZoom((z) => Math.max(1, z / 1.4))}
            className="p-1 bg-[#DCE0E5] border border-[#111317]/25 text-[#111317] hover:bg-[#111317] hover:text-white cursor-pointer"
            title="Zoom Out"
          >
            <ZoomOut className="w-3.5 h-3.5" />
          </button>
          <button
            onClick={() => {
              setZoom(1);
              setPan([0, 0]);
            }}
            className="p-1 bg-[#DCE0E5] border border-[#111317]/25 text-[#111317] hover:bg-[#111317] hover:text-white cursor-pointer"
            title="Reset Map"
          >
            <RotateCcw className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      <div className="relative w-full h-[295px] overflow-hidden border border-[#111317]/25 bg-[#CFD3D9]">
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

        <div className="absolute bottom-2 left-2.5 right-2.5 flex items-center justify-between pointer-events-none text-[10px]">
          <div className="flex items-center gap-3 bg-[#DCE0E5]/90 backdrop-blur px-2.5 py-1 border border-[#111317]/25 text-[#111317]">
            <span className="inline-flex items-center gap-1">
              <span className="w-2.5 h-2.5 rounded-full bg-[#111317]" />
              Target
            </span>
            <span className="inline-flex items-center gap-1">
              <span className="w-2.5 h-2.5 rounded-full bg-white border border-[#111317]" />
              Retrieved Top-K
            </span>
          </div>

          {hoveredIdx >= 0 && (
            <div className="bg-[#111317] px-2.5 py-1 text-white font-mono">
              AOI #{aoiIds[hoveredIdx]} | FAR {metrics15d[hoveredIdx * 15 + 2].toFixed(2)} | MaxH{' '}
              {metrics15d[hoveredIdx * 15 + 0].toFixed(0)}m
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
