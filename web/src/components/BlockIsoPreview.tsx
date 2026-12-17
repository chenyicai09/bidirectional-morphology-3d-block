import React, { useEffect, useRef, useState } from 'react';
import { blockStore } from '../lib/blockStore';
import type { BlockGeometryData } from '../types';

interface BlockIsoPreviewProps {
  sampleIndex: number;
  size?: number;
  colorMode?: 'studio' | 'height' | 'wireframe';
  darkBg?: boolean;
  className?: string;
}

function heightToMutedTone(h: number, shade: number, darkBg: boolean): string {
  // Architectural graphite-to-ivory or muted slate gradient
  const t = Math.max(0, Math.min(1, h / 65));
  if (darkBg) {
    const v = Math.round((135 + t * 105) * shade);
    return `rgba(${v},${v},${Math.min(255, v + 6)},0.88)`;
  }
  const base = 228 - t * 92;
  const v = Math.round(base * (0.82 + 0.18 * shade));
  return `rgba(${v},${v + 2},${v + 5},0.78)`;
}

export const BlockIsoPreview: React.FC<BlockIsoPreviewProps> = ({
  sampleIndex,
  size = 120,
  colorMode = 'studio',
  darkBg = false,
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

    const yaw = -0.68;
    const cosY = Math.cos(yaw);
    const sinY = Math.sin(yaw);
    const tilt = 0.56;
    const zScale = 0.84;

    const proj = (x: number, y: number, z: number): [number, number] => {
      const rx = x * cosY - y * sinY;
      const ry = x * sinY + y * cosY;
      return [rx, -ry * tilt - z * zScale];
    };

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
    const pad = size * 0.11;
    const scale = Math.min((size - 2 * pad) / spanX, (size - 2 * pad) / spanY);
    const cx = 0.5 * (minX + maxX);
    const cy = 0.5 * (minY + maxY);

    const toScreen = (x: number, y: number, z: number): [number, number] => {
      const [px, py] = proj(x, y, z);
      return [size * 0.5 + (px - cx) * scale, size * 0.5 + (py - cy) * scale];
    };

    // 1. Ground block footprint outline
    for (const ring of block.aoiRings) {
      if (ring.length < 3) continue;
      ctx.beginPath();
      for (let i = 0; i < ring.length; i++) {
        const [sx, sy] = toScreen(ring[i][0], ring[i][1], 0);
        if (i === 0) ctx.moveTo(sx, sy);
        else ctx.lineTo(sx, sy);
      }
      ctx.closePath();
      ctx.fillStyle = darkBg ? 'rgba(255, 255, 255, 0.06)' : 'rgba(17, 19, 23, 0.045)';
      ctx.fill();
      ctx.strokeStyle = darkBg ? 'rgba(255, 255, 255, 0.35)' : 'rgba(17, 19, 23, 0.38)';
      ctx.lineWidth = Math.max(0.65, size / 145);
      ctx.stroke();
    }

    // 2. Sort buildings back-to-front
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
        return { b, depth: mx * sinY + my * cosY };
      })
      .sort((a, c) => c.depth - a.depth);

    const strokeEdge = darkBg
      ? size < 60
        ? 'rgba(255, 255, 255, 0.55)'
        : 'rgba(255, 255, 255, 0.85)'
      : size < 60
        ? 'rgba(17, 19, 23, 0.58)'
        : 'rgba(17, 19, 23, 0.88)';
    const edgeWidth = size < 60 ? 0.45 : 0.78;

    for (const { b } of sortedBuildings) {
      const h = b.height;
      const walls: { depth: number; pts: [number, number][]; shade: number }[] = [];

      for (const ring of b.rings) {
        const n = ring.length;
        for (let i = 0; i < n; i++) {
          const [x0, y0] = ring[i];
          const [x1, y1] = ring[(i + 1) % n];
          const mx = 0.5 * (x0 + x1);
          const my = 0.5 * (y0 + y1);
          const wDepth = mx * sinY + my * cosY;

          const rx0 = x0 * cosY - y0 * sinY;
          const ry0 = x0 * sinY + y0 * cosY;
          const rx1 = x1 * cosY - y1 * sinY;
          const ry1 = x1 * sinY + y1 * cosY;
          const edx = rx1 - rx0;
          const edy = ry1 - ry0;
          const len = Math.hypot(edx, edy) || 1;
          const nx = edy / len;
          const ny = -edx / len;
          const light = 0.5 * (nx * 0.75 - ny * 0.65 + 1);
          const shade = 0.62 + 0.28 * Math.max(0, Math.min(1, light));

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

        if (colorMode === 'wireframe') {
          ctx.fillStyle = darkBg ? 'rgba(255,255,255,0.08)' : 'rgba(255,255,255,0.28)';
        } else if (colorMode === 'height') {
          ctx.fillStyle = heightToMutedTone(h, w.shade, darkBg);
        } else {
          ctx.fillStyle = darkBg
            ? `rgba(255,255,255,${(0.12 * w.shade).toFixed(2)})`
            : `rgba(244,246,248,${(0.52 * w.shade).toFixed(2)})`;
        }
        ctx.fill();
        if (size >= 44) {
          ctx.strokeStyle = strokeEdge;
          ctx.lineWidth = edgeWidth;
          ctx.stroke();
        }
      }

      // Roof
      ctx.beginPath();
      for (const ring of b.rings) {
        for (let i = 0; i < ring.length; i++) {
          const [sx, sy] = toScreen(ring[i][0], ring[i][1], h);
          if (i === 0) ctx.moveTo(sx, sy);
          else ctx.lineTo(sx, sy);
        }
        ctx.closePath();
      }
      if (colorMode === 'wireframe') {
        ctx.fillStyle = darkBg ? 'rgba(255,255,255,0.14)' : 'rgba(255,255,255,0.42)';
      } else if (colorMode === 'height') {
        ctx.fillStyle = heightToMutedTone(h, 1.0, darkBg);
      } else {
        ctx.fillStyle = darkBg ? 'rgba(255,255,255,0.22)' : 'rgba(248,250,252,0.72)';
      }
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
