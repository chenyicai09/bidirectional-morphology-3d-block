import earcut from 'earcut';
import type { BlockGeometryData, BuildingFootprint } from '../types';

const SHARD_SIZE = 150;

class BlockGeometryStore {
  private cache = new Map<number, BlockGeometryData>();
  private shardPromises = new Map<number, Promise<void>>();
  private listeners = new Set<() => void>();

  subscribe(fn: () => void): () => void {
    this.listeners.add(fn);
    return () => this.listeners.delete(fn);
  }

  private notify() {
    for (const fn of this.listeners) fn();
  }

  get(sampleIndex: number): BlockGeometryData | undefined {
    return this.cache.get(sampleIndex);
  }

  async loadPreviewBundle(baseUrl = './data/som_previews.bin'): Promise<void> {
    const res = await fetch(baseUrl);
    if (!res.ok) throw new Error(`Failed to fetch ${baseUrl}: ${res.status}`);
    const buf = await res.arrayBuffer();
    this.decodePackBuffer(buf);
    this.notify();
  }

  async ensureBlocks(sampleIndices: number[]): Promise<void> {
    const neededShards = new Set<number>();
    for (const idx of sampleIndices) {
      if (idx >= 0 && !this.cache.has(idx)) {
        neededShards.add(Math.floor(idx / SHARD_SIZE));
      }
    }
    if (neededShards.size === 0) return;

    await Promise.all(Array.from(neededShards).map((sh) => this.loadShard(sh)));
    this.notify();
  }

  private loadShard(shardId: number): Promise<void> {
    const existing = this.shardPromises.get(shardId);
    if (existing) return existing;

    const padded = String(shardId).padStart(3, '0');
    const url = `./data/blocks/shard_${padded}.bin`;
    const p = fetch(url)
      .then((res) => {
        if (!res.ok) throw new Error(`Failed to load shard ${url}`);
        return res.arrayBuffer();
      })
      .then((buf) => {
        this.decodePackBuffer(buf);
      });

    this.shardPromises.set(shardId, p);
    return p;
  }

  private decodePackBuffer(buf: ArrayBuffer): void {
    const dv = new DataView(buf);
    const magic =
      String.fromCharCode(dv.getUint8(0)) +
      String.fromCharCode(dv.getUint8(1)) +
      String.fromCharCode(dv.getUint8(2)) +
      String.fromCharCode(dv.getUint8(3));
    if (magic !== 'BLK1') {
      throw new Error(`Invalid block pack header: ${magic}`);
    }
    const count = dv.getUint32(4, true);
    let tablePos = 8;
    for (let i = 0; i < count; i++) {
      const sampleIndex = dv.getUint16(tablePos, true);
      const offset = dv.getUint32(tablePos + 4, true);
      tablePos += 12;
      if (!this.cache.has(sampleIndex)) {
        this.cache.set(sampleIndex, this.decodeSingleBlock(dv, offset));
      }
    }
  }

  private decodeSingleBlock(dv: DataView, pos: number): BlockGeometryData {
    const sampleIndex = dv.getUint16(pos, true);
    const aoiId = dv.getUint16(pos + 2, true);
    const lon = dv.getFloat32(pos + 4, true);
    const lat = dv.getFloat32(pos + 8, true);
    const scale = dv.getFloat32(pos + 12, true);
    let p = pos + 16;

    let maxR2 = 100;
    const numAoiRings = dv.getUint16(p, true);
    p += 2;
    const aoiRings: [number, number][][] = [];
    for (let r = 0; r < numAoiRings; r++) {
      const nPts = dv.getUint16(p, true);
      p += 2;
      const ring: [number, number][] = new Array(nPts);
      for (let k = 0; k < nPts; k++) {
        const x = dv.getInt16(p, true) * scale;
        const y = dv.getInt16(p + 2, true) * scale;
        p += 4;
        ring[k] = [x, y];
        const r2 = x * x + y * y;
        if (r2 > maxR2) maxR2 = r2;
      }
      aoiRings.push(ring);
    }

    const numBuildings = dv.getUint16(p, true);
    p += 2;
    const buildings: BuildingFootprint[] = new Array(numBuildings);
    let maxH = 0;
    for (let b = 0; b < numBuildings; b++) {
      const height = dv.getFloat32(p, true);
      const numRings = dv.getUint8(p + 4);
      p += 5;
      if (height > maxH) maxH = height;
      const rings: [number, number][][] = new Array(numRings);
      for (let r = 0; r < numRings; r++) {
        const nPts = dv.getUint16(p, true);
        p += 2;
        const ring: [number, number][] = new Array(nPts);
        for (let k = 0; k < nPts; k++) {
          const x = dv.getInt16(p, true) * scale;
          const y = dv.getInt16(p + 2, true) * scale;
          p += 4;
          ring[k] = [x, y];
          const r2 = x * x + y * y;
          if (r2 > maxR2) maxR2 = r2;
        }
        rings[r] = ring;
      }
      buildings[b] = { height, rings };
    }

    return {
      sampleIndex,
      aoiId,
      lon,
      lat,
      aoiRings,
      buildings,
      radiusMeters: Math.sqrt(maxR2),
      maxHeightMeters: maxH,
    };
  }
}

export const blockStore = new BlockGeometryStore();

/**
 * Export any BlockGeometryData directly to a clean Wavefront .OBJ string (in physical meters)
 * ready for Rhino, Grasshopper, Blender, or QGIS/CityEngine.
 */
export function exportBlockToObj(block: BlockGeometryData): string {
  const lines: string[] = [
    `# New York City 3D City Block - Sample #${block.sampleIndex} (Block ID: ${block.aoiId})`,
    `# Center (Lon, Lat): ${block.lon.toFixed(6)}, ${block.lat.toFixed(6)}`,
    `# Units: meters (local Cartesian tangent plane)`,
    `# Reference: Cai et al. (2025), Sustainable Cities and Society 129, 106441`,
    '',
  ];

  let vOffset = 1;

  // Group 1: Ground Block Boundary Plate (z = 0)
  lines.push(`o Block_Footprint_${block.aoiId}`);
  for (const ring of block.aoiRings) {
    if (ring.length < 3) continue;
    const flat: number[] = [];
    for (const [x, y] of ring) {
      flat.push(x, y);
      lines.push(`v ${x.toFixed(3)} ${y.toFixed(3)} 0.000`);
    }
    const tris = earcut(flat);
    for (let t = 0; t < tris.length; t += 3) {
      const i0 = vOffset + tris[t];
      const i1 = vOffset + tris[t + 1];
      const i2 = vOffset + tris[t + 2];
      lines.push(`f ${i0} ${i1} ${i2}`);
    }
    vOffset += ring.length;
  }

  // Group 2: 3D Extruded Buildings
  lines.push('');
  lines.push(`o Buildings_Block_${block.aoiId}`);
  for (let bIdx = 0; bIdx < block.buildings.length; bIdx++) {
    const b = block.buildings[bIdx];
    const h = b.height;
    const flat: number[] = [];
    const holeIndices: number[] = [];
    const allPts: [number, number][] = [];

    for (let r = 0; r < b.rings.length; r++) {
      const ring = b.rings[r];
      if (r > 0) holeIndices.push(allPts.length);
      for (const pt of ring) {
        flat.push(pt[0], pt[1]);
        allPts.push(pt);
      }
    }
    if (allPts.length < 3) continue;

    const n = allPts.length;
    // Bottom vertices (z = 0) then Top vertices (z = h)
    for (const [x, y] of allPts) {
      lines.push(`v ${x.toFixed(3)} ${y.toFixed(3)} 0.000`);
    }
    for (const [x, y] of allPts) {
      lines.push(`v ${x.toFixed(3)} ${y.toFixed(3)} ${h.toFixed(3)}`);
    }

    const tris = earcut(flat, holeIndices.length > 0 ? holeIndices : undefined, 2);
    for (let t = 0; t < tris.length; t += 3) {
      const a = tris[t];
      const c = tris[t + 1];
      const d = tris[t + 2];
      // Roof
      lines.push(`f ${vOffset + n + a} ${vOffset + n + c} ${vOffset + n + d}`);
      // Floor
      lines.push(`f ${vOffset + a} ${vOffset + d} ${vOffset + c}`);
    }

    // Side walls per ring
    let ringStart = 0;
    for (const ring of b.rings) {
      const rl = ring.length;
      for (let k = 0; k < rl; k++) {
        const cur = ringStart + k;
        const nxt = ringStart + ((k + 1) % rl);
        const b0 = vOffset + cur;
        const b1 = vOffset + nxt;
        const t1 = vOffset + n + nxt;
        const t0 = vOffset + n + cur;
        lines.push(`f ${b0} ${b1} ${t1} ${t0}`);
      }
      ringStart += rl;
    }

    vOffset += 2 * n;
  }

  return lines.join('\n');
}

export function triggerObjDownload(block: BlockGeometryData): void {
  const objText = exportBlockToObj(block);
  const blob = new Blob([objText], { type: 'text/plain;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `New_York_City_3D_Block_${block.aoiId}.obj`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}
