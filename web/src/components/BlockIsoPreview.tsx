import React, { useEffect, useRef, useState } from 'react';
import { blockStore } from '../lib/blockStore';
import type { BlockGeometryData } from '../types';

interface BlockIsoPreviewProps {
  sampleIndex: number;
  size?: number;
  colorMode?: 'studio' | 'height';
  darkBg?: boolean;
  className?: string;
}

function heightToColor(h: number, shade: number): string {
  // Height spectrum: <15m slate-sky, 15-45m teal-emerald, >45m amber-gold
  let r: number, g: number, b: number;
  if (h < 15) {
    const t = Math.min(1, h / 15);
    r = 95 + t * 25;
    g = 155 + t * 45;
    b = 225 - t * 15;
  } else if (h < 50) {
    const t = (h - 15) / 35;
    r = 70 + t * 145;
    g = 195 - t * 10;
    b = 185 - t * 105;
  } else {
    const t = Math.min(1, (h - 50) / 80);
    r = 235 + t * 20;
    g = 175 - t * 65;
    b = 75 - t * 30;
  }
  return `rgb(${Math.round(r * shade)},${Math.round(g * shade)},${Math.round(b * shade)})`;
}

export const BlockIsoPreview: React.FC<BlockIsoPreviewProps> = ({
  sampleIndex,
  size = 120,
  colorMode = 'studio',
  darkBg = true,
  className = '',
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [block, setBlock] = useState<BlockGeometryData | undefined>(() =>
    blockStore.get(sampleIndex)
  );

  useEffect(() => {
    const cached = blockStore.get(sampleIndex);
    if (cached) {
      setBlock(cached);
    } else {
      // Keep previous frame visible until shard arrives to prevent blank flicker during live morphing
      blockStore.ensureBlocks([sampleIndex]).catch(() => {});
    }
    return blockStore.subscribe(() => {
      const b = blockStore.get(sampleIndex);
      if (b) setBlock(b);
    });
  }, [sampleIndex]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = size * dpr;
    canvas.height = size * dpr;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    ctx.save();
    ctx.scale(dpr, dpr);
    ctx.clearRect(0, 0, size, size);

    if (!block) {
      ctx.restore();
      return;
    }

    // Isometric camera basis
    const yaw = -0.68; // ~ -39 deg
    const cosY = Math.cos(yaw);
    const sinY = Math.sin(yaw);
    const tilt = 0.56; // ~ 32 deg vertical foreshortening
    const zScale = 0.84;

    const proj = (x: number, y: number, z: number): [number, number] => {
      const rx = x * cosY - y * sinY;
      const ry = x * sinY + y * cosY;
      return [rx, -ry * tilt - z * zScale];
    };

    // Fit bounding box in 2D screen coords
    let minX = Infinity,
      maxX = -Infinity,
      minY = Infinity,
      maxY = -Infinity;

    const expandPt = (x: number, y: number, z: number) => {
      const [px, py] = proj(x, y, z);
      if (px < minX) minX = px;
      if (px > maxX) maxX = px;
      if (py < minY) minY = py;
      if (py > maxY) maxY = py;
    };

    for (const ring of block.aoiRings) {
      for (const [x, y] of ring) expandPt(x, y, 0);
    }
    for (const b of block.buildings) {
      const ring = b.rings[0];
      if (!ring) continue;
      for (const [x, y] of ring) {
        expandPt(x, y, 0);
        expandPt(x, y, b.height);
      }
    }

    if (!Number.isFinite(minX)) {
      ctx.restore();
      return;
    }

    const spanX = Math.max(maxX - minX, 10);
    const spanY = Math.max(maxY - minY, 10);
    const pad = size * 0.1;
    const scale = Math.min((size - 2 * pad) / spanX, (size - 2 * pad) / spanY);
    const cx = 0.5 * (minX + maxX);
    const cy = 0.5 * (minY + maxY);

    const toScreen = (x: number, y: number, z: number): [number, number] => {
      const [px, py] = proj(x, y, z);
      return [size * 0.5 + (px - cx) * scale, size * 0.5 + (py - cy) * scale];
    };

    // 1. Draw 2D block footprint plate & outline
    for (const ring of block.aoiRings) {
      if (ring.length < 3) continue;
      ctx.beginPath();
      for (let i = 0; i < ring.length; i++) {
        const [sx, sy] = toScreen(ring[i][0], ring[i][1], 0);
        if (i === 0) ctx.moveTo(sx, sy);
        else ctx.lineTo(sx, sy);
      }
      ctx.closePath();
      ctx.fillStyle = darkBg ? 'rgba(255, 255, 255, 0.08)' : 'rgba(15, 23, 42, 0.06)';
      ctx.fill();
      ctx.strokeStyle = darkBg ? 'rgba(226, 232, 240, 0.42)' : 'rgba(51, 65, 85, 0.45)';
      ctx.lineWidth = Math.max(0.7, size / 150);
      ctx.stroke();
    }

    // 2. Sort buildings back-to-front by centroid depth (ry = x*sinY + y*cosY, larger ry is further back in -ry screen Y!)
    const sortedBuildings = block.buildings
      .map((b) => {
        const ring = b.rings[0];
        let sumX = 0,
          sumY = 0;
        for (const [x, y] of ring) {
          sumX += x;
          sumY += y;
        }
        const mx = sumX / ring.length;
        const my = sumY / ring.length;
        // Larger ry -> higher up on screen (-ry smaller) -> further from viewer!
        const depth = mx * sinY + my * cosY;
        return { b, depth };
      })
      .sort((a, c) => c.depth - a.depth);

    const strokeEdge =
      size < 65
        ? 'rgba(15, 23, 42, 0.25)'
        : darkBg
          ? 'rgba(15, 23, 42, 0.5)'
          : 'rgba(30, 41, 59, 0.45)';
    const edgeWidth = size < 65 ? 0.35 : 0.6;

    for (const { b } of sortedBuildings) {
      const h = b.height;
      // Collect wall quads from all rings and sort back-to-front
      const walls: {
        depth: number;
        pts: [number, number][];
        shade: number;
      }[] = [];

      for (const ring of b.rings) {
        const n = ring.length;
        for (let i = 0; i < n; i++) {
          const [x0, y0] = ring[i];
          const [x1, y1] = ring[(i + 1) % n];
          const mx = 0.5 * (x0 + x1);
          const my = 0.5 * (y0 + y1);
          const wDepth = mx * sinY + my * cosY;

          // 2D edge normal in rotated view coords
          const rx0 = x0 * cosY - y0 * sinY;
          const ry0 = x0 * sinY + y0 * cosY;
          const rx1 = x1 * cosY - y1 * sinY;
          const ry1 = x1 * sinY + y1 * cosY;
          const edx = rx1 - rx0;
          const edy = ry1 - ry0;
          const len = Math.hypot(edx, edy) || 1;
          // Directional light from bottom-left / top-right
          const nx = edy / len;
          const ny = -edx / len;
          const light = 0.5 * (nx * 0.75 - ny * 0.65 + 1);
          const shade = 0.56 + 0.3 * Math.max(0, Math.min(1, light));

          walls.push({
            depth: wDepth,
            shade,
            pts: [
              toScreen(x0, y0, 0),
              toScreen(x1, y1, 0),
              toScreen(x1, y1, h),
              toScreen(x0, y0, h),
            ],
          });
        }
      }

      walls.sort((a, c) => c.depth - a.depth);
      for (const w of walls) {
        ctx.beginPath();
        ctx.moveTo(w.pts[0][0], w.pts[0][1]);
        ctx.lineTo(w.pts[1][0], w.pts[1][1]);
        ctx.lineTo(w.pts[2][0], w.pts[2][1]);
        ctx.lineTo(w.pts[3][0], w.pts[3][1]);
        ctx.closePath();
        if (colorMode === 'height') {
          ctx.fillStyle = heightToColor(h, w.shade);
        } else {
          const g = Math.round(248 * w.shade);
          ctx.fillStyle = `rgb(${g},${g},${Math.min(255, g + 5)})`;
        }
        ctx.fill();
        if (size >= 48) {
          ctx.strokeStyle = strokeEdge;
          ctx.lineWidth = edgeWidth;
          ctx.stroke();
        }
      }

      // Draw roof (with holes using evenodd fill!)
      ctx.beginPath();
      for (const ring of b.rings) {
        for (let i = 0; i < ring.length; i++) {
          const [sx, sy] = toScreen(ring[i][0], ring[i][1], h);
          if (i === 0) ctx.moveTo(sx, sy);
          else ctx.lineTo(sx, sy);
        }
        ctx.closePath();
      }
      ctx.fillStyle =
        colorMode === 'height' ? heightToColor(h, 1.0) : 'rgb(248, 250, 252)';
      ctx.fill('evenodd');
      ctx.strokeStyle = strokeEdge;
      ctx.lineWidth = edgeWidth;
      ctx.stroke();
    }

    ctx.restore();
  }, [block, size, colorMode, darkBg]);

  return (
    <canvas
      ref={canvasRef}
      style={{ width: size, height: size }}
      className={`block select-none ${className}`}
    />
  );
};
