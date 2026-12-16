export type MetricSetId = 'AllBlockMetric' | 'OneBMC' | 'Spacemate' | 'BlockShape';

export type RetrievalMethod = 'somEncoding' | 'directFeature' | 'bmuOnly';

export interface IndicatorMeta {
  index: number;
  id: string;
  name: string;
  nameZh: string;
  category: 'Height' | 'SurfaceRatio' | 'BlockContent' | 'Block2DShape';
  unit: string;
  desc: string;
  mean: number;
  std: number;
  min: number;
  max: number;
  p01: number;
  p05: number;
  p50: number;
  p95: number;
  p99: number;
}

export interface BenchmarkCase {
  caseNum: number;
  mmaIndex1Based: number;
  sampleIndex: number;
  aoiId: number;
  title: string;
  titleZh: string;
  desc: string;
}

export interface SomModelData {
  id: MetricSetId;
  name: string;
  nameZh: string;
  paperSource: string;
  gridWidth: number;
  gridHeight: number;
  featureIndices: number[];
  featureIds: string[];
  means: number[];
  stds: number[];
  weights: number[][]; // 100 x D
  rgbColors: [number, number, number][]; // 100 x [r,g,b] in 0..1
  neuronCounts: number[]; // 100
  neuronTopSamples: number[][]; // 100 x up to 12 sample indices
}

export interface AppMetadata {
  numBlocks: number;
  aoiIds: number[];
  indicators: IndicatorMeta[];
  pearsonCorrelation: number[][];
  benchmarkCases: BenchmarkCase[];
  somModels: Record<MetricSetId, SomModelData>;
}

export interface BuildingFootprint {
  height: number; // meters
  rings: [number, number][][]; // ring[0] = exterior, ring[1..] = holes, in local meters
}

export interface BlockGeometryData {
  sampleIndex: number;
  aoiId: number;
  lon: number;
  lat: number;
  aoiRings: [number, number][][]; // local meters
  buildings: BuildingFootprint[];
  radiusMeters: number;
  maxHeightMeters: number;
}

export interface RetrievalItem {
  rank: number;
  sampleIndex: number;
  aoiId: number;
  distance: number;
  bmu: number;
  somEncoding: Float32Array;
}

export interface RetrievalResponse {
  metricSetId: MetricSetId;
  method: RetrievalMethod;
  normalizedVector: number[];
  somEncoding: Float32Array; // length 100
  bmu: number;
  topNeurons: { neuron: number; dist: number }[];
  items: RetrievalItem[];
}
