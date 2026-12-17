import React, { useEffect, useRef } from 'react';
import type { RetrievalItem } from '../types';

interface FrontpageHeroMapProps {
  locations: Float32Array; // N * 2 (lon, lat)
  numBlocks: number;
  retrievedItems: RetrievalItem[];
  activeRankIdx: number;
  onSelectRank: (rankIdx: number) => void;
}

/**
 * Frameless architectural monochrome ink-stipple map of all 14,248 NYC blocks
 * floating directly on the cool silver-grey studio canvas.
 */
export const FrontpageHeroMap: React.FC<FrontpageHeroMapProps> = ({
  locations,
  numBlocks,
  retrievedItems,
  activeRankIdx,
  onSelectRank,
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const stateRef = useRef({ retrievedItems, activeRankIdx });
  stateRef.current = { retrievedItems, activeRankIdx };

  const lonMin = -74.042,
    lonMax = -73.732;
  const latMin = 40.555,
    latMax = 40.872;
  const cosLat = Math.cos((40.71 * Math.PI) / 180);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const offscreen = document.createElement('canvas');
    let lastW = 0;
    let lastH = 0;

    const rebuildBase = (w: number, h: number, dpr: number) => {
      offscreen.width = w * dpr;
      offscreen.height = h * dpr;
      const octx = offscreen.getContext('2d');
      if (!octx) return;

      octx.save();
      octx.scale(dpr, dpr);
      octx.clearRect(0, 0, w, h);

      const pad = 10;
      const spanX = (lonMax - lonMin) * cosLat;
      const spanY = latMax - latMin;
      const scale = Math.min((w - 2 * pad) / spanX, (h - 2 * pad) / spanY);
      const cxLon = 0.5 * (lonMin + lonMax);
      const cyLat = 0.5 * (latMin + latMax);

      // Monochrome architectural graphite stipple for all 14,248 NYC blocks
      octx.fillStyle = 'rgba(17, 19, 23, 0.30)';
      for (let i = 0; i < numBlocks; i++) {
        const lon = locations[i * 2];
        const lat = locations[i * 2 + 1];
        const sx = w * 0.5 + (lon - cxLon) * cosLat * scale;
        const sy = h * 0.5 - (lat - cyLat) * scale;
        octx.fillRect(sx - 0.7, sy - 0.7, 1.4, 1.4);
      }

      octx.restore();
      lastW = w;
      lastH = h;
    };

    let frameId = 0;
    const renderLoop = (now: number) => {
      frameId = requestAnimationFrame(renderLoop);
      const rect = canvas.getBoundingClientRect();
      const w = Math.round(rect.width || 240);
      const h = Math.round(rect.height || 220);
      const dpr = Math.min(window.devicePixelRatio || 1, 2);

      if (w !== lastW || h !== lastH) {
        canvas.width = w * dpr;
        canvas.height = h * dpr;
        rebuildBase(w, h, dpr);
      }

      const ctx = canvas.getContext('2d');
      if (!ctx) return;
      ctx.save();
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.drawImage(offscreen, 0, 0);
      ctx.scale(dpr, dpr);

      const pad = 10;
      const spanX = (lonMax - lonMin) * cosLat;
      const spanY = latMax - latMin;
      const scale = Math.min((w - 2 * pad) / spanX, (h - 2 * pad) / spanY);
      const cxLon = 0.5 * (lonMin + lonMax);
      const cyLat = 0.5 * (latMin + latMax);

      const topItems = stateRef.current.retrievedItems.slice(0, 4);
      const selRank = stateRef.current.activeRankIdx;
      const pulse = (now % 1800) / 1800;

      // Subtle hairline constellation connecting retrieved blocks
      if (topItems.length > 1) {
        const p0 = topItems[selRank] ?? topItems[0];
        const x0 = w * 0.5 + (locations[p0.sampleIndex * 2] - cxLon) * cosLat * scale;
        const y0 = h * 0.5 - (locations[p0.sampleIndex * 2 + 1] - cyLat) * scale;
        ctx.beginPath();
        for (let i = 0; i < topItems.length; i++) {
          if (i === selRank) continue;
          const idx = topItems[i].sampleIndex;
          const xi = w * 0.5 + (locations[idx * 2] - cxLon) * cosLat * scale;
          const yi = h * 0.5 - (locations[idx * 2 + 1] - cyLat) * scale;
          ctx.moveTo(x0, y0);
          ctx.lineTo(xi, yi);
        }
        ctx.strokeStyle = 'rgba(17, 19, 23, 0.28)';
        ctx.setLineDash([2, 2]);
        ctx.lineWidth = 0.9;
        ctx.stroke();
        ctx.setLineDash([]);
      }

      // Non-overlapping sharp architectural callout badges
      const labelBoxes: { bx: number; by: number; tw: number; label: string }[] = new Array(
        topItems.length
      );
      const occupied: { x0: number; y0: number; x1: number; y1: number }[] = [];
      ctx.font = '600 9px ui-monospace, SFMono-Regular, monospace';

      for (let i = 0; i < topItems.length; i++) {
        const item = topItems[i];
        const idx = item.sampleIndex;
        const sx = w * 0.5 + (locations[idx * 2] - cxLon) * cosLat * scale;
        const sy = h * 0.5 - (locations[idx * 2 + 1] - cyLat) * scale;
        const label = `#${item.rank} ${item.aoiId}`;
        const tw = ctx.measureText(label).width + 8;
        const offsetX = sx + tw + 12 > w ? -tw - 7 : 8;
        const bx = Math.max(2, Math.min(w - tw - 2, sx + offsetX));
        let by = Math.max(2, Math.min(h - 17, sy - 7));

        for (const candY of [by, by - 16, by + 16, by - 32, by + 32]) {
          const cy = Math.max(2, Math.min(h - 17, candY));
          const hit = occupied.some(
            (b) => bx < b.x1 + 2 && bx + tw > b.x0 - 2 && cy < b.y1 + 2 && cy + 14 > b.y0 - 2
          );
          if (!hit) {
            by = cy;
            break;
          }
        }
        occupied.push({ x0: bx, y0: by, x1: bx + tw, y1: by + 14 });
        labelBoxes[i] = { bx, by, tw, label };
      }

      for (let i = topItems.length - 1; i >= 0; i--) {
        const item = topItems[i];
        const idx = item.sampleIndex;
        const sx = w * 0.5 + (locations[idx * 2] - cxLon) * cosLat * scale;
        const sy = h * 0.5 - (locations[idx * 2 + 1] - cyLat) * scale;
        const isActive = i === selRank;

        if (isActive) {
          const ringR = 5 + pulse * 14;
          ctx.beginPath();
          ctx.arc(sx, sy, ringR, 0, Math.PI * 2);
          ctx.strokeStyle = `rgba(17, 19, 23, ${(1 - pulse) * 0.7})`;
          ctx.lineWidth = 1.2;
          ctx.stroke();

          ctx.beginPath();
          ctx.arc(sx, sy, 4.2, 0, Math.PI * 2);
          ctx.fillStyle = '#111317';
          ctx.fill();
          ctx.lineWidth = 1.3;
          ctx.strokeStyle = '#FFFFFF';
          ctx.stroke();

          const { bx, by, tw, label } = labelBoxes[i];
          ctx.fillStyle = '#111317';
          ctx.fillRect(bx, by, tw, 13.5);
          ctx.fillStyle = '#FFFFFF';
          ctx.textBaseline = 'middle';
          ctx.textAlign = 'left';
          ctx.fillText(label, bx + 4, by + 7);
        } else {
          ctx.beginPath();
          ctx.arc(sx, sy, 5.2, 0, Math.PI * 2);
          ctx.fillStyle = 'rgba(240, 242, 245, 0.94)';
          ctx.fill();
          ctx.lineWidth = 1.1;
          ctx.strokeStyle = '#111317';
          ctx.stroke();

          ctx.fillStyle = '#111317';
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.fillText(String(item.rank), sx, sy + 0.5);
        }
      }

      ctx.restore();
    };

    frameId = requestAnimationFrame(renderLoop);
    return () => cancelAnimationFrame(frameId);
  }, [locations, numBlocks]);

  const handleClick = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const mx = e.clientX - rect.left;
    const my = e.clientY - rect.top;
    const w = rect.width;
    const h = rect.height;
    const pad = 10;
    const spanX = (lonMax - lonMin) * cosLat;
    const spanY = latMax - latMin;
    const scale = Math.min((w - 2 * pad) / spanX, (h - 2 * pad) / spanY);
    const cxLon = 0.5 * (lonMin + lonMax);
    const cyLat = 0.5 * (latMin + latMax);

    stateRef.current.retrievedItems.slice(0, 4).forEach((item, rIdx) => {
      const idx = item.sampleIndex;
      const sx = w * 0.5 + (locations[idx * 2] - cxLon) * cosLat * scale;
      const sy = h * 0.5 - (locations[idx * 2 + 1] - cyLat) * scale;
      if (Math.hypot(sx - mx, sy - my) < 15) {
        onSelectRank(rIdx);
      }
    });
  };

  return (
    <canvas
      ref={canvasRef}
      onClick={handleClick}
      className="w-full h-full block cursor-pointer"
    />
  );
};
