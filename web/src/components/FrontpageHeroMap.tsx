import React, { useEffect, useRef } from 'react';
import type { RetrievalItem, SomModelData } from '../types';

interface FrontpageHeroMapProps {
  locations: Float32Array; // N * 2 (lon, lat)
  bmus: Uint8Array;
  som: SomModelData;
  retrievedItems: RetrievalItem[];
  onSelectSample: (sampleIndex: number) => void;
}

export const FrontpageHeroMap: React.FC<FrontpageHeroMapProps> = ({
  locations,
  bmus,
  som,
  retrievedItems,
  onSelectSample,
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const itemsRef = useRef<RetrievalItem[]>(retrievedItems);
  itemsRef.current = retrievedItems;

  const lonMin = -74.042,
    lonMax = -73.732;
  const latMin = 40.555,
    latMax = 40.872;
  const cosLat = Math.cos((40.71 * Math.PI) / 180);

  // Pre-render the 14,248 NYC blocks base layer onto an offscreen canvas for silky 60 FPS radar animation!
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
      octx.fillStyle = '#060a13';
      octx.fillRect(0, 0, w, h);

      // Subtle radial glow behind Manhattan/Brooklyn
      const grad = octx.createRadialGradient(w * 0.42, h * 0.48, 10, w * 0.48, h * 0.5, w * 0.65);
      grad.addColorStop(0, 'rgba(14, 165, 233, 0.08)');
      grad.addColorStop(1, 'rgba(6, 10, 19, 0)');
      octx.fillStyle = grad;
      octx.fillRect(0, 0, w, h);

      const pad = 16;
      const spanX = (lonMax - lonMin) * cosLat;
      const spanY = latMax - latMin;
      const scale = Math.min((w - 2 * pad) / spanX, (h - 2 * pad) / spanY);
      const cxLon = 0.5 * (lonMin + lonMax);
      const cyLat = 0.5 * (latMin + latMax);

      const rgbCss = som.rgbColors.map(
        ([r, g, b]) =>
          `rgba(${Math.round(r * 255)},${Math.round(g * 255)},${Math.round(b * 255)},0.62)`
      );

      const N = bmus.length;
      for (let i = 0; i < N; i++) {
        const lon = locations[i * 2];
        const lat = locations[i * 2 + 1];
        const sx = w * 0.5 + (lon - cxLon) * cosLat * scale;
        const sy = h * 0.5 - (lat - cyLat) * scale;
        octx.fillStyle = rgbCss[bmus[i]];
        octx.fillRect(sx - 0.8, sy - 0.8, 1.6, 1.6);
      }

      // Subtle borough labels for geographic context
      octx.font = '600 9px ui-sans-serif, system-ui, sans-serif';
      octx.fillStyle = 'rgba(148, 163, 184, 0.45)';
      const project = (lon: number, lat: number): [number, number] => [
        w * 0.5 + (lon - cxLon) * cosLat * scale,
        h * 0.5 - (lat - cyLat) * scale,
      ];
      const labels: [string, number, number][] = [
        ['MANHATTAN', -73.975, 40.785],
        ['BROOKLYN', -73.95, 40.645],
        ['QUEENS', -73.83, 40.735],
        ['BRONX', -73.875, 40.845],
      ];
      for (const [text, lon, lat] of labels) {
        const [lx, ly] = project(lon, lat);
        octx.fillText(text, lx - 24, ly);
      }

      octx.restore();
      lastW = w;
      lastH = h;
    };

    let frameId = 0;
    const renderLoop = (now: number) => {
      frameId = requestAnimationFrame(renderLoop);
      const rect = canvas.getBoundingClientRect();
      const w = Math.round(rect.width || 320);
      const h = Math.round(rect.height || 300);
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

      const pad = 16;
      const spanX = (lonMax - lonMin) * cosLat;
      const spanY = latMax - latMin;
      const scale = Math.min((w - 2 * pad) / spanX, (h - 2 * pad) / spanY);
      const cxLon = 0.5 * (lonMin + lonMax);
      const cyLat = 0.5 * (latMin + latMax);

      const topItems = itemsRef.current.slice(0, 4);
      const pulse = (now % 1600) / 1600; // 0..1 radar pulse

      // Connect top-4 retrieved blocks with subtle constellation lines from #1
      if (topItems.length > 1) {
        const p0Idx = topItems[0].sampleIndex;
        const x0 = w * 0.5 + (locations[p0Idx * 2] - cxLon) * cosLat * scale;
        const y0 = h * 0.5 - (locations[p0Idx * 2 + 1] - cyLat) * scale;
        ctx.beginPath();
        for (let i = 1; i < topItems.length; i++) {
          const idx = topItems[i].sampleIndex;
          const xi = w * 0.5 + (locations[idx * 2] - cxLon) * cosLat * scale;
          const yi = h * 0.5 - (locations[idx * 2 + 1] - cyLat) * scale;
          ctx.moveTo(x0, y0);
          ctx.lineTo(xi, yi);
        }
        ctx.strokeStyle = 'rgba(56, 189, 248, 0.28)';
        ctx.setLineDash([3, 3]);
        ctx.lineWidth = 1.1;
        ctx.stroke();
        ctx.setLineDash([]);
      }

      // Precompute non-overlapping callout label boxes (#1 priority first)
      const labelBoxes: { bx: number; by: number; tw: number; label: string }[] = new Array(
        topItems.length
      );
      const occupied: { x0: number; y0: number; x1: number; y1: number }[] = [];
      ctx.font = 'bold 9.5px ui-monospace, SFMono-Regular, monospace';

      for (let i = 0; i < topItems.length; i++) {
        const item = topItems[i];
        const idx = item.sampleIndex;
        const sx = w * 0.5 + (locations[idx * 2] - cxLon) * cosLat * scale;
        const sy = h * 0.5 - (locations[idx * 2 + 1] - cyLat) * scale;
        const label = `#${item.rank} AOI ${item.aoiId}`;
        const tw = ctx.measureText(label).width + 10;
        const offsetX = sx + tw + 14 > w ? -tw - 8 : 9;
        const bx = Math.max(4, Math.min(w - tw - 4, sx + offsetX));
        let by = Math.max(4, Math.min(h - 32, sy - 8));

        // Nudge vertically if overlapping an already-placed higher-priority label
        const candidates = [by, by - 18, by + 18, by - 36, by + 36];
        for (const candY of candidates) {
          const cy = Math.max(4, Math.min(h - 34, candY));
          const hit = occupied.some(
            (box) => bx < box.x1 + 3 && bx + tw > box.x0 - 3 && cy < box.y1 + 2 && cy + 15 > box.y0 - 2
          );
          if (!hit) {
            by = cy;
            break;
          }
        }
        occupied.push({ x0: bx, y0: by, x1: bx + tw, y1: by + 15 });
        labelBoxes[i] = { bx, by, tw, label };
      }

      // Draw beacons & callout tags back-to-front (#4 -> #1)
      for (let i = topItems.length - 1; i >= 0; i--) {
        const item = topItems[i];
        const idx = item.sampleIndex;
        const sx = w * 0.5 + (locations[idx * 2] - cxLon) * cosLat * scale;
        const sy = h * 0.5 - (locations[idx * 2 + 1] - cyLat) * scale;
        const isFirst = i === 0;

        // Expanding radar ring
        const ringR = (isFirst ? 8 : 5) + pulse * (isFirst ? 18 : 11);
        ctx.beginPath();
        ctx.arc(sx, sy, ringR, 0, Math.PI * 2);
        ctx.strokeStyle = isFirst
          ? `rgba(16, 185, 129, ${(1 - pulse) * 0.85})`
          : `rgba(56, 189, 248, ${(1 - pulse) * 0.65})`;
        ctx.lineWidth = isFirst ? 2 : 1.3;
        ctx.stroke();

        // Core pin
        ctx.beginPath();
        ctx.arc(sx, sy, isFirst ? 6.5 : 5, 0, Math.PI * 2);
        ctx.fillStyle = isFirst ? '#10b981' : '#0ea5e9';
        ctx.fill();
        ctx.lineWidth = 1.8;
        ctx.strokeStyle = '#ffffff';
        ctx.stroke();

        // Callout pill badge
        const { bx, by, tw, label } = labelBoxes[i];
        ctx.fillStyle = isFirst ? 'rgba(6, 78, 59, 0.94)' : 'rgba(15, 23, 42, 0.92)';
        ctx.strokeStyle = isFirst ? 'rgba(52, 211, 153, 0.85)' : 'rgba(56, 189, 248, 0.65)';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.roundRect(bx, by, tw, 15, 4);
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = isFirst ? '#a7f3d0' : '#e0f2fe';
        ctx.textBaseline = 'middle';
        ctx.fillText(label, bx + 5, by + 7.5);
      }

      ctx.restore();
    };

    frameId = requestAnimationFrame(renderLoop);
    return () => cancelAnimationFrame(frameId);
  }, [locations, bmus, som]);

  const handleClick = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const mx = e.clientX - rect.left;
    const my = e.clientY - rect.top;
    const w = rect.width;
    const h = rect.height;
    const pad = 16;
    const spanX = (lonMax - lonMin) * cosLat;
    const spanY = latMax - latMin;
    const scale = Math.min((w - 2 * pad) / spanX, (h - 2 * pad) / spanY);
    const cxLon = 0.5 * (lonMin + lonMax);
    const cyLat = 0.5 * (latMin + latMax);

    for (const item of itemsRef.current.slice(0, 4)) {
      const idx = item.sampleIndex;
      const sx = w * 0.5 + (locations[idx * 2] - cxLon) * cosLat * scale;
      const sy = h * 0.5 - (locations[idx * 2 + 1] - cyLat) * scale;
      if (Math.hypot(sx - mx, sy - my) < 16) {
        onSelectSample(idx);
        return;
      }
    }
  };

  return (
    <canvas
      ref={canvasRef}
      onClick={handleClick}
      className="w-full h-full min-h-[260px] block cursor-pointer"
    />
  );
};
