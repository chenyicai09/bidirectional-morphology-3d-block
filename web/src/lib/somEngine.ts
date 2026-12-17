import type {
  AppMetadata,
  MetricSetId,
  RetrievalItem,
  RetrievalMethod,
  RetrievalResponse,
  SomModelData,
} from '../types';

export const METRIC_SET_ORDER: MetricSetId[] = [
  'AllBlockMetric',
  'OneBMC',
  'Spacemate',
  'BlockShape',
];

interface PrecomputedSetCache {
  dim: number;
  normFeatures: Float32Array; // N * dim
  somEncodings: Float32Array; // N * 100
  bmus: Uint8Array; // N
}

export class SomRetrievalEngine {
  readonly meta: AppMetadata;
  readonly metrics15d: Float32Array; // N * 15
  readonly locations: Float32Array; // N * 2 (lon, lat)
  readonly numBlocks: number;
  private caches: Record<MetricSetId, PrecomputedSetCache>;

  constructor(meta: AppMetadata, metrics15d: Float32Array, locations: Float32Array) {
    this.meta = meta;
    this.metrics15d = metrics15d;
    this.locations = locations;
    this.numBlocks = meta.numBlocks;
    this.caches = {
      AllBlockMetric: this.buildSetCache(meta.somModels.AllBlockMetric),
      OneBMC: this.buildSetCache(meta.somModels.OneBMC),
      Spacemate: this.buildSetCache(meta.somModels.Spacemate),
      BlockShape: this.buildSetCache(meta.somModels.BlockShape),
    };
  }

  getBlockMetrics(sampleIndex: number): number[] {
    const off = sampleIndex * 15;
    const arr = new Array<number>(15);
    for (let i = 0; i < 15; i++) arr[i] = this.metrics15d[off + i];
    return arr;
  }

  getBlockBmu(sampleIndex: number, metricSetId: MetricSetId): number {
    return this.caches[metricSetId].bmus[sampleIndex];
  }

  getAllBmus(metricSetId: MetricSetId): Uint8Array {
    return this.caches[metricSetId].bmus;
  }

  getBlockSomEncoding(sampleIndex: number, metricSetId: MetricSetId): Float32Array {
    const enc = this.caches[metricSetId].somEncodings;
    return enc.subarray(sampleIndex * 100, sampleIndex * 100 + 100);
  }

  private buildSetCache(som: SomModelData): PrecomputedSetCache {
    const N = this.numBlocks;
    const cols = som.featureIndices;
    const D = cols.length;
    const means = som.means;
    const stds = som.stds;
    const W = som.weights;

    const normFeatures = new Float32Array(N * D);
    const somEncodings = new Float32Array(N * 100);
    const bmus = new Uint8Array(N);
    const tmp = new Float64Array(D);

    for (let i = 0; i < N; i++) {
      const mOff = i * 15;
      let normSq = 0;
      for (let d = 0; d < D; d++) {
        const raw = this.metrics15d[mOff + cols[d]];
        const z = (raw - means[d]) / (stds[d] || 1);
        tmp[d] = z;
        normSq += z * z;
      }
      const invNorm = normSq > 0 ? 1 / Math.sqrt(normSq) : 1;
      const fOff = i * D;
      for (let d = 0; d < D; d++) {
        const v = tmp[d] * invNorm;
        tmp[d] = v;
        normFeatures[fOff + d] = v;
      }

      const sOff = i * 100;
      let bestK = 0;
      let bestDist = Infinity;
      for (let k = 0; k < 100; k++) {
        const wk = W[k];
        let dSq = 0;
        for (let d = 0; d < D; d++) {
          const diff = tmp[d] - wk[d];
          dSq += diff * diff;
        }
        const dist = Math.sqrt(dSq);
        somEncodings[sOff + k] = dist;
        if (dist < bestDist) {
          bestDist = dist;
          bestK = k;
        }
      }
      bmus[i] = bestK;
    }

    return { dim: D, normFeatures, somEncodings, bmus };
  }

  encodeMetricsVector(raw15D: number[], metricSetId: MetricSetId) {
    const som = this.meta.somModels[metricSetId];
    const cols = som.featureIndices;
    const D = cols.length;
    const z = new Array<number>(D);
    let normSq = 0;
    for (let d = 0; d < D; d++) {
      const val = (raw15D[cols[d]] - som.means[d]) / (som.stds[d] || 1);
      z[d] = val;
      normSq += val * val;
    }
    const invNorm = normSq > 0 ? 1 / Math.sqrt(normSq) : 1;
    const normalizedVector = z.map((v) => v * invNorm);

    const somEncoding = new Float32Array(100);
    const neuronDists: { neuron: number; dist: number }[] = new Array(100);
    for (let k = 0; k < 100; k++) {
      const wk = som.weights[k];
      let dSq = 0;
      for (let d = 0; d < D; d++) {
        const diff = normalizedVector[d] - wk[d];
        dSq += diff * diff;
      }
      const dist = Math.sqrt(dSq);
      somEncoding[k] = dist;
      neuronDists[k] = { neuron: k, dist };
    }
    neuronDists.sort((a, b) => a.dist - b.dist);
    return {
      normalizedVector,
      somEncoding,
      bmu: neuronDists[0].neuron,
      topNeurons: neuronDists.slice(0, 5),
    };
  }

  retrieveBySample(
    targetSampleIndex: number,
    metricSetId: MetricSetId,
    method: RetrievalMethod = 'somEncoding',
    topK = 8
  ): RetrievalResponse {
    const raw15D = this.getBlockMetrics(targetSampleIndex);
    return this.retrieveInternal(raw15D, metricSetId, method, topK, targetSampleIndex);
  }

  retrieveByCustomMetrics(
    raw15D: number[],
    metricSetId: MetricSetId,
    method: RetrievalMethod = 'somEncoding',
    topK = 8,
    excludeSampleIndex = -1
  ): RetrievalResponse {
    return this.retrieveInternal(raw15D, metricSetId, method, topK, excludeSampleIndex);
  }

  private retrieveInternal(
    raw15D: number[],
    metricSetId: MetricSetId,
    method: RetrievalMethod,
    topK: number,
    excludeSampleIndex: number
  ): RetrievalResponse {
    const encoded = this.encodeMetricsVector(raw15D, metricSetId);
    const cache = this.caches[metricSetId];
    const N = this.numBlocks;
    const D = cache.dim;

    const candidates: { idx: number; dist: number }[] = [];

    if (method === 'somEncoding') {
      const targetS = encoded.somEncoding;
      const allS = cache.somEncodings;
      for (let i = 0; i < N; i++) {
        if (i === excludeSampleIndex) continue;
        const off = i * 100;
        let dSq = 0;
        for (let k = 0; k < 100; k++) {
          const diff = allS[off + k] - targetS[k];
          dSq += diff * diff;
        }
        candidates.push({ idx: i, dist: Math.sqrt(dSq) });
      }
    } else if (method === 'directFeature') {
      const targetF = encoded.normalizedVector;
      const allF = cache.normFeatures;
      for (let i = 0; i < N; i++) {
        if (i === excludeSampleIndex) continue;
        const off = i * D;
        let dSq = 0;
        for (let d = 0; d < D; d++) {
          const diff = allF[off + d] - targetF[d];
          dSq += diff * diff;
        }
        candidates.push({ idx: i, dist: Math.sqrt(dSq) });
      }
    } else {
      // BMU-only retrieval: filter to blocks in the same BMU, ranked by feature distance to BMU weight / target
      const targetBmu = encoded.bmu;
      const targetF = encoded.normalizedVector;
      const allF = cache.normFeatures;
      const bmus = cache.bmus;
      for (let i = 0; i < N; i++) {
        if (i === excludeSampleIndex || bmus[i] !== targetBmu) continue;
        const off = i * D;
        let dSq = 0;
        for (let d = 0; d < D; d++) {
          const diff = allF[off + d] - targetF[d];
          dSq += diff * diff;
        }
        candidates.push({ idx: i, dist: Math.sqrt(dSq) });
      }
    }

    candidates.sort((a, b) => a.dist - b.dist);
    const topSlice = candidates.slice(0, topK);

    const items: RetrievalItem[] = topSlice.map((c, r) => ({
      rank: r + 1,
      sampleIndex: c.idx,
      aoiId: this.meta.aoiIds[c.idx],
      distance: c.dist,
      bmu: cache.bmus[c.idx],
      somEncoding: cache.somEncodings.subarray(c.idx * 100, c.idx * 100 + 100),
    }));

    return {
      metricSetId,
      method,
      normalizedVector: encoded.normalizedVector,
      somEncoding: encoded.somEncoding,
      bmu: encoded.bmu,
      topNeurons: encoded.topNeurons,
      items,
    };
  }
}
