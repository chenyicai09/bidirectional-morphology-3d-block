import React, { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowRight, ExternalLink, Pause, Play } from 'lucide-react';
import { blockStore } from '../lib/blockStore';
import type { SomRetrievalEngine } from '../lib/somEngine';
import { Block3DViewer } from './Block3DViewer';
import { BlockIsoPreview } from './BlockIsoPreview';
import { FrontpageHeroMap } from './FrontpageHeroMap';
import { ParametricInput3D } from './ParametricInput3D';

interface PromotionalFrontpageProps {
  engine: SomRetrievalEngine;
  onEnterWorkbench: (initialSampleIndex?: number) => void;
}

interface UrbanRegimePreset {
  id: string;
  label: string;
  anchorCaseNum: number; // Authentic Paper Benchmark Case 1..9
}

const REGIME_PRESETS: UrbanRegimePreset[] = [
  { id: 'courtyard', label: 'Courtyard', anchorCaseNum: 1 },
  { id: 'linear', label: 'Linear', anchorCaseNum: 2 },
  { id: 'midrise', label: 'Mid-Rise', anchorCaseNum: 3 },
  { id: 'towerpark', label: 'Towers', anchorCaseNum: 5 },
  { id: 'triangular', label: 'Wedge', anchorCaseNum: 9 },
  { id: 'highrise', label: 'High-Rise', anchorCaseNum: 7 },
];

// 6 representative indicators spanning all 4 paper UMI categories (SurfaceRatio, Height, BlockContent, Block2DShape)
const HERO_SLIDER_INDICES = [2, 1, 6, 5, 9, 14]; // FAR, BCR, WAH, SDH, NOB, BSS

export const PromotionalFrontpage: React.FC<PromotionalFrontpageProps> = ({
  engine,
  onEnterWorkbench,
}) => {
  const { meta } = engine;
  const som = meta.somModels.AllBlockMetric;

  // Anchored strictly on the authentic 15D feature vectors of the NYC dataset
  const keyframeVectors = useMemo(() => {
    return REGIME_PRESETS.map((preset) => {
      const bc =
        meta.benchmarkCases.find((c) => c.caseNum === preset.anchorCaseNum) ??
        meta.benchmarkCases[0];
      return {
        ...preset,
        sampleIndex: bc.sampleIndex,
        metrics: engine.getBlockMetrics(bc.sampleIndex),
      };
    });
  }, [engine, meta]);

  const [isPlaying, setIsPlaying] = useState<boolean>(true);
  const [activePresetIdx, setActivePresetIdx] = useState<number>(0);
  const [liveMetrics, setLiveMetrics] = useState<number[]>(() =>
    keyframeVectors[0] ? [...keyframeVectors[0].metrics] : new Array(15).fill(1)
  );

  const animStateRef = useRef<{ segIdx: number; segStartMs: number }>({
    segIdx: 0,
    segStartMs: performance.now(),
  });

  // Pre-warm 3D block shards along the trajectory
  useEffect(() => {
    const warmSet = new Set<number>();
    const K = keyframeVectors.length;
    for (let i = 0; i < K; i++) {
      const a = keyframeVectors[i].metrics;
      const b = keyframeVectors[(i + 1) % K].metrics;
      for (let step = 0; step <= 6; step++) {
        const t = step / 6;
        const interp = a.map((va, idx) => va + (b[idx] - va) * t);
        const res = engine.retrieveByCustomMetrics(interp, 'AllBlockMetric', 'somEncoding', 4);
        for (const item of res.items) warmSet.add(item.sampleIndex);
      }
    }
    blockStore.ensureBlocks(Array.from(warmSet)).catch(() => {});
  }, [engine, keyframeVectors]);

  useEffect(() => {
    if (!isPlaying || keyframeVectors.length < 2) return;

    const MORPH_MS = 2400;
    const HOLD_MS = 1200;
    const TOTAL_SEG_MS = MORPH_MS + HOLD_MS;
    animStateRef.current.segStartMs = performance.now();

    const timer = window.setInterval(() => {
      const now = performance.now();
      let elapsed = now - animStateRef.current.segStartMs;
      let seg = animStateRef.current.segIdx;

      if (elapsed >= TOTAL_SEG_MS) {
        seg = (seg + 1) % keyframeVectors.length;
        animStateRef.current.segIdx = seg;
        animStateRef.current.segStartMs = now;
        elapsed = 0;
      }

      const nextSeg = (seg + 1) % keyframeVectors.length;
      const rawT = Math.min(1, elapsed / MORPH_MS);
      const easeT = 0.5 - 0.5 * Math.cos(rawT * Math.PI);

      const mA = keyframeVectors[seg].metrics;
      const mB = keyframeVectors[nextSeg].metrics;
      const blended = mA.map((va, i) => va + (mB[i] - va) * easeT);

      setLiveMetrics(blended);
      setActivePresetIdx(easeT > 0.55 ? nextSeg : seg);
    }, 55);

    return () => window.clearInterval(timer);
  }, [isPlaying, keyframeVectors]);

  // Strict SOM calculation: exact Z-score (ddof=1) -> L2 unit norm -> 100D SOMEncoding Euclidean distance against 14,248 real NYC blocks
  const liveRetrieval = useMemo(() => {
    return engine.retrieveByCustomMetrics(liveMetrics, 'AllBlockMetric', 'somEncoding', 4);
  }, [engine, liveMetrics]);

  useEffect(() => {
    blockStore
      .ensureBlocks(liveRetrieval.items.map((x) => x.sampleIndex))
      .catch(() => {});
  }, [liveRetrieval]);

  const jumpToPreset = (idx: number) => {
    setIsPlaying(false);
    setActivePresetIdx(idx);
    animStateRef.current.segIdx = idx;
    setLiveMetrics([...keyframeVectors[idx].metrics]);
  };

  // Strictly update ONLY the exact modified metric dimension on the real 15D vector (zero synthetic heuristics)
  const handleHeroSliderChange = (indIdx: number, newVal: number) => {
    setIsPlaying(false);
    setLiveMetrics((prev) => {
      const next = [...prev];
      next[indIdx] = newVal;
      return next;
    });
  };

  const topMatch = liveRetrieval.items[0];
  const topMatchMetrics = topMatch ? engine.getBlockMetrics(topMatch.sampleIndex) : undefined;

  let minEnc = Infinity,
    maxEnc = -Infinity;
  for (let k = 0; k < 100; k++) {
    const v = liveRetrieval.somEncoding[k];
    if (v < minEnc) minEnc = v;
    if (v > maxEnc) maxEnc = v;
  }
  const encSpan = Math.max(maxEnc - minEnc, 1e-6);

  return (
    <div className="h-screen w-screen overflow-hidden bg-[#050810] text-slate-100 flex flex-col px-5 lg:px-7 py-4 gap-4 select-none">
      {/* Bold Full-Screen Display Title Bar */}
      <header className="flex flex-wrap items-center justify-between gap-4 shrink-0">
        <div className="flex items-baseline gap-4 flex-wrap">
          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-black tracking-tight uppercase leading-none text-white">
            Morphology Metrics{' '}
            <span className="text-sky-400 font-light">↔</span>{' '}
            <span className="bg-gradient-to-r from-sky-400 via-cyan-300 to-emerald-300 bg-clip-text text-transparent">
              3D City Blocks
            </span>
          </h1>
          <a
            href="https://doi.org/10.1016/j.scs.2025.106441"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-bold tracking-wider uppercase bg-slate-900 text-emerald-300 border border-emerald-500/30 hover:border-emerald-400 transition"
          >
            <span>SCS 2025</span>
            <ExternalLink className="w-3 h-3" />
          </a>
        </div>

        {/* Minimal Preset Pills + Play/Pause + Enter Workbench CTA */}
        <div className="flex items-center gap-2 flex-wrap">
          <div className="hidden md:flex items-center gap-1 bg-slate-900/90 p-1 rounded-xl border border-slate-800">
            {keyframeVectors.map((kf, idx) => {
              const active = activePresetIdx === idx;
              return (
                <button
                  key={kf.id}
                  onClick={() => jumpToPreset(idx)}
                  className={`px-2.5 py-1 rounded-lg text-xs font-bold uppercase tracking-wide transition cursor-pointer ${
                    active
                      ? 'bg-sky-500/25 text-sky-200 border border-sky-400/50'
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  {kf.label}
                </button>
              );
            })}
          </div>

          <button
            onClick={() => setIsPlaying((p) => !p)}
            title={isPlaying ? 'Pause' : 'Play'}
            className={`p-2 rounded-xl border transition cursor-pointer ${
              isPlaying
                ? 'bg-sky-500/20 border-sky-400/50 text-sky-300'
                : 'bg-slate-900 border-slate-700 text-slate-300 hover:text-white'
            }`}
          >
            {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4 fill-current" />}
          </button>

          <button
            onClick={() => onEnterWorkbench(topMatch?.sampleIndex)}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-black uppercase tracking-wider bg-gradient-to-r from-sky-500 to-emerald-400 hover:from-sky-400 hover:to-emerald-300 text-slate-950 shadow-lg shadow-sky-500/20 transition cursor-pointer"
          >
            <span>SOM Workbench</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </header>

      {/* Edge-to-Edge Full-Viewport 4-Stage Visual Grid */}
      <div className="flex-1 min-h-0 grid grid-cols-1 xl:grid-cols-12 gap-4">
        {/* STAGE 01 (3 cols): INPUT METRICS & 3D INPUT FORM */}
        <div className="xl:col-span-3 rounded-2xl border border-sky-500/25 bg-slate-900/55 p-4 flex flex-col gap-3 min-h-0">
          <div className="flex items-baseline justify-between shrink-0">
            <h2 className="text-lg font-black uppercase tracking-tight text-white">
              <span className="text-sky-400 mr-1.5">01</span>Input Metrics
            </h2>
            <span className="text-xs font-mono font-bold text-sky-300">QUERY</span>
          </div>

          {/* 3D Input Model */}
          <div className="relative flex-1 min-h-[180px] rounded-xl overflow-hidden border border-slate-800 bg-[#070b14]">
            <ParametricInput3D metrics15d={liveMetrics} />
          </div>

          {/* 6 Spacious Interactive Sliders */}
          <div className="space-y-2 shrink-0">
            {HERO_SLIDER_INDICES.map((indIdx) => {
              const ind = meta.indicators[indIdx];
              const val = liveMetrics[indIdx];
              const minV = ind.p01;
              const maxV = ind.p99;
              const pct = Math.max(0, Math.min(100, ((val - minV) / (maxV - minV)) * 100));
              const step = ind.id === 'NOB' ? 1 : maxV > 20 ? 0.5 : 0.01;

              return (
                <div
                  key={ind.id}
                  className="bg-slate-950/80 border border-slate-800/90 rounded-xl px-3 py-2"
                >
                  <div className="flex items-center justify-between text-xs mb-1.5">
                    <span className="font-extrabold tracking-wide text-slate-200">{ind.id}</span>
                    <span className="font-mono font-bold text-sky-300">
                      {ind.id === 'NOB' ? Math.round(val) : val.toFixed(2)}
                      {ind.unit !== '-' && ind.unit !== 'count' ? ` ${ind.unit}` : ''}
                    </span>
                  </div>
                  <div className="relative flex items-center">
                    <div className="w-full h-1.5 rounded-full bg-slate-800 overflow-hidden">
                      <div
                        style={{ width: `${pct}%` }}
                        className="h-full bg-gradient-to-r from-sky-500 to-emerald-400"
                      />
                    </div>
                    <input
                      type="range"
                      min={minV}
                      max={maxV}
                      step={step}
                      value={Math.max(minV, Math.min(maxV, val))}
                      onChange={(e) =>
                        handleHeroSliderChange(indIdx, parseFloat(e.target.value))
                      }
                      className="absolute inset-0 w-full opacity-0 cursor-pointer"
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* STAGE 02 (2 cols): SOM 10x10 */}
        <div className="xl:col-span-2 rounded-2xl border border-cyan-500/25 bg-slate-900/55 p-4 flex flex-col justify-between gap-3 min-h-0">
          <div className="flex items-baseline justify-between shrink-0">
            <h2 className="text-lg font-black uppercase tracking-tight text-white">
              <span className="text-cyan-400 mr-1.5">02</span>SOM
            </h2>
            <span className="text-xs font-mono font-bold text-cyan-300">10×10</span>
          </div>

          <div className="my-auto space-y-4">
            <div className="aspect-square w-full mx-auto grid grid-cols-10 grid-rows-10 gap-0.5 p-1.5 rounded-xl bg-slate-950 border border-slate-800">
              {Array.from({ length: 100 }, (_, k) => {
                const sim = Math.pow(1 - (liveRetrieval.somEncoding[k] - minEnc) / encSpan, 3.0);
                const [wr, wg, wb] = som.rgbColors[k];
                const r = Math.round(wr * 85 + sim * 170);
                const g = Math.round(wg * 85 + sim * 170);
                const b = Math.round(wb * 95 + sim * 160);
                const isBmu = k === liveRetrieval.bmu;
                return (
                  <div
                    key={k}
                    style={{ backgroundColor: `rgb(${r},${g},${b})` }}
                    className={`rounded-[2px] ${
                      isBmu
                        ? 'ring-2 ring-white shadow-[0_0_12px_#38bdf8] z-10 scale-110'
                        : ''
                    }`}
                  />
                );
              })}
            </div>

            <div className="rounded-xl bg-slate-950/85 border border-slate-800 py-3 px-2 text-center">
              <div className="text-xl font-mono font-black text-cyan-300">
                ({Math.floor(liveRetrieval.bmu / 10)}, {liveRetrieval.bmu % 10})
              </div>
              <div className="text-[10px] font-bold uppercase tracking-widest text-slate-500 mt-0.5">
                BMU NEURON
              </div>
            </div>

            <div className="rounded-xl bg-slate-950/85 border border-slate-800 p-3">
              <div className="flex items-center justify-between text-[10px] font-mono font-bold text-slate-400 mb-2">
                <span>100D VECTOR</span>
                <span className="text-cyan-300">s(x̂)</span>
              </div>
              <div className="h-16 flex items-end gap-[1px]">
                {Array.from({ length: 50 }, (_, i) => {
                  const v = liveRetrieval.somEncoding[i * 2];
                  const hPct = 14 + (1 - (v - minEnc) / encSpan) * 86;
                  return (
                    <div
                      key={i}
                      style={{ height: `${hPct}%` }}
                      className="flex-1 bg-cyan-400/80 rounded-t-[1px]"
                    />
                  );
                })}
              </div>
            </div>
          </div>

          <div className="text-center font-mono text-xs font-bold text-slate-500 shrink-0">
            14,248 BLOCKS
          </div>
        </div>

        {/* STAGE 03 (4 cols): RETRIEVED 3D BLOCKS */}
        <div className="xl:col-span-4 rounded-2xl border border-emerald-500/25 bg-slate-900/55 p-4 flex flex-col gap-3 min-h-0">
          <div className="flex items-baseline justify-between shrink-0">
            <h2 className="text-lg font-black uppercase tracking-tight text-white">
              <span className="text-emerald-400 mr-1.5">03</span>Retrieved Blocks
            </h2>
            {topMatch && (
              <span className="text-xs font-mono font-bold text-emerald-300">
                d = {topMatch.distance.toFixed(3)}
              </span>
            )}
          </div>

          <div className="flex-1 min-h-[220px]">
            {topMatch && (
              <Block3DViewer
                sampleIndex={topMatch.sampleIndex}
                metrics15d={topMatchMetrics}
                titleBadge="#1 MATCH"
              />
            )}
          </div>

          <div className="grid grid-cols-3 gap-2.5 shrink-0">
            {liveRetrieval.items.slice(1, 4).map((item) => (
              <button
                key={item.sampleIndex}
                onClick={() => onEnterWorkbench(item.sampleIndex)}
                className="rounded-xl bg-slate-950/85 border border-slate-800 hover:border-emerald-400 p-2 flex flex-col items-center transition cursor-pointer"
              >
                <div className="w-full flex items-center justify-between text-[10px] font-mono font-bold mb-0.5">
                  <span className="text-sky-300">#{item.rank}</span>
                  <span className="text-emerald-300">{item.distance.toFixed(3)}</span>
                </div>
                <BlockIsoPreview
                  sampleIndex={item.sampleIndex}
                  size={84}
                  colorMode="height"
                  darkBg={true}
                />
                <span className="text-[10.5px] font-mono font-bold text-slate-200 mt-1">
                  AOI #{item.aoiId}
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* STAGE 04 (3 cols): NYC MAP */}
        <div className="xl:col-span-3 rounded-2xl border border-amber-500/25 bg-slate-900/55 p-4 flex flex-col gap-3 min-h-0">
          <div className="flex items-baseline justify-between shrink-0">
            <h2 className="text-lg font-black uppercase tracking-tight text-white">
              <span className="text-amber-400 mr-1.5">04</span>NYC Map
            </h2>
            {topMatch && (
              <span className="text-xs font-mono font-bold text-amber-300">
                AOI #{topMatch.aoiId}
              </span>
            )}
          </div>

          <div className="relative flex-1 min-h-[260px] rounded-xl overflow-hidden border border-slate-800 bg-[#060a13]">
            <FrontpageHeroMap
              locations={engine.locations}
              bmus={engine.getAllBmus('AllBlockMetric')}
              som={som}
              retrievedItems={liveRetrieval.items}
              onSelectSample={(sIdx) => onEnterWorkbench(sIdx)}
            />
          </div>
        </div>
      </div>
    </div>
  );
};
