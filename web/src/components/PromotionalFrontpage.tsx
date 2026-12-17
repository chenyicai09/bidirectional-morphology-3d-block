import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  Boxes,
  Cpu,
  ExternalLink,
  Github,
  MapPin,
  Pause,
  Play,
  Sliders,
  Sparkles,
} from 'lucide-react';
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
  subtitle: string;
  anchorCaseNum: number; // Paper Case 1..9
}

const REGIME_PRESETS: UrbanRegimePreset[] = [
  {
    id: 'courtyard',
    label: 'Low-Rise Courtyard',
    subtitle: 'Perimeter residential fabric with inner open space',
    anchorCaseNum: 1,
  },
  {
    id: 'linear',
    label: 'Linear Bar Block',
    subtitle: 'Elongated avenue block with uniform mid-rise roofscape',
    anchorCaseNum: 2,
  },
  {
    id: 'midrise',
    label: 'Varied Mid-Density',
    subtitle: 'Compact mixed-height urban block with stepped skyline',
    anchorCaseNum: 3,
  },
  {
    id: 'towerpark',
    label: 'Tower-in-the-Park',
    subtitle: 'Dispersed high-rise towers with generous open ground',
    anchorCaseNum: 5,
  },
  {
    id: 'triangular',
    label: 'Diagonal Wedge Block',
    subtitle: 'Non-orthogonal Broadway-style triangular urban block',
    anchorCaseNum: 9,
  },
  {
    id: 'highrise',
    label: 'High-Density Core',
    subtitle: 'Vertical Manhattan commercial/mixed tower cluster',
    anchorCaseNum: 7,
  },
];

// Key sliders surfaced on the Hero Frontpage for intuitive interaction
const HERO_SLIDER_INDICES = [2, 1, 6, 5, 9, 14]; // FAR, BCR, WAH, SDH, NOB, BSS

export const PromotionalFrontpage: React.FC<PromotionalFrontpageProps> = ({
  engine,
  onEnterWorkbench,
}) => {
  const { meta } = engine;
  const som = meta.somModels.AllBlockMetric;

  // Build 15D keyframe vectors from the 6 anchor cases in the NYC dataset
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

  // Pre-warm 3D block shards along the entire 6-keyframe morphing loop so transitions have zero network lag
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

  // Smooth continuous interpolation loop across the 6 urban morphology regimes
  useEffect(() => {
    if (!isPlaying || keyframeVectors.length < 2) return;

    const MORPH_MS = 2400;
    const HOLD_MS = 1300;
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
      // Smooth cosine ease-in-out
      const easeT = 0.5 - 0.5 * Math.cos(rawT * Math.PI);

      const mA = keyframeVectors[seg].metrics;
      const mB = keyframeVectors[nextSeg].metrics;
      const blended = mA.map((va, i) => va + (mB[i] - va) * easeT);

      setLiveMetrics(blended);
      setActivePresetIdx(easeT > 0.55 ? nextSeg : seg);
    }, 55);

    return () => window.clearInterval(timer);
  }, [isPlaying, keyframeVectors]);

  // Live SOMEncoding & Top-4 real-world NYC 3D block retrieval
  const liveRetrieval = useMemo(() => {
    return engine.retrieveByCustomMetrics(liveMetrics, 'AllBlockMetric', 'somEncoding', 4);
  }, [engine, liveMetrics]);

  // Ensure any newly reached blocks via manual slider drag are loaded immediately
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

  const handleHeroSliderChange = (indIdx: number, newVal: number) => {
    setIsPlaying(false);
    const next = [...liveMetrics];
    next[indIdx] = newVal;
    // Keep coupled height/density metrics physically coherent when user drags a primary slider
    if (indIdx === 2) {
      // FAR changed -> adjust WAH & AS proportionally if BCR fixed
      const bcr = Math.max(0.08, next[1]);
      const estStories = Math.max(1, newVal / bcr);
      next[11] = estStories;
      next[6] = estStories * 3.3;
      next[4] = estStories * 3.1;
      next[0] = Math.max(next[6] * 1.35, next[6] + next[5]);
    } else if (indIdx === 6) {
      // WAH changed -> keep AveH, AS, MaxH coherent
      next[4] = newVal * 0.92;
      next[11] = Math.max(1, newVal / 3.3);
      next[0] = Math.max(newVal + next[5] * 1.4, newVal * 1.2);
      next[2] = Math.max(0.15, next[1] * next[11]);
    } else if (indIdx === 1) {
      // BCR changed -> update FAR & OSR coherently
      next[2] = Math.max(0.15, newVal * Math.max(1, next[11]));
      next[12] = Math.max(0.02, (1 - newVal) / Math.max(0.2, next[2]));
    }
    setLiveMetrics(next);
  };

  const topMatch = liveRetrieval.items[0];
  const topMatchMetrics = topMatch ? engine.getBlockMetrics(topMatch.sampleIndex) : undefined;

  // Compute min/max of 100D SOMEncoding for glowing mini neural bridge
  let minEnc = Infinity,
    maxEnc = -Infinity;
  for (let k = 0; k < 100; k++) {
    const v = liveRetrieval.somEncoding[k];
    if (v < minEnc) minEnc = v;
    if (v > maxEnc) maxEnc = v;
  }
  const encSpan = Math.max(maxEnc - minEnc, 1e-6);

  return (
    <div className="flex-1 flex flex-col">
      {/* Hero Banner & Title */}
      <section className="relative overflow-hidden border-b border-slate-800/80 bg-gradient-to-b from-slate-950 via-[#070d1a] to-[#060911] px-4 lg:px-8 pt-7 pb-6">
        <div className="pointer-events-none absolute -top-28 left-1/4 w-[520px] h-[260px] rounded-full bg-sky-500/10 blur-3xl" />
        <div className="pointer-events-none absolute -top-20 right-1/5 w-[420px] h-[240px] rounded-full bg-emerald-500/10 blur-3xl" />

        <div className="max-w-[1600px] mx-auto flex flex-col lg:flex-row lg:items-end justify-between gap-5 relative z-10">
          <div className="space-y-2.5 max-w-4xl">
            <div className="inline-flex flex-wrap items-center gap-2">
              <span className="px-2.5 py-0.5 rounded-full text-[11px] font-semibold tracking-wide uppercase bg-sky-500/15 text-sky-300 border border-sky-500/30">
                Sustainable Cities and Society · 2025
              </span>
              <a
                href="https://doi.org/10.1016/j.scs.2025.106441"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 text-xs text-slate-400 hover:text-sky-300 transition"
              >
                <BookOpen className="w-3.5 h-3.5" />
                <span>DOI: 10.1016/j.scs.2025.106441</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>

            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight text-white leading-tight">
              Bi-Directional Mapping of{' '}
              <span className="bg-gradient-to-r from-sky-400 via-cyan-300 to-emerald-300 bg-clip-text text-transparent">
                Urban Morphology Metrics
              </span>{' '}
              &amp;{' '}
              <span className="bg-gradient-to-r from-emerald-300 to-amber-200 bg-clip-text text-transparent">
                3D City Blocks
              </span>
            </h1>

            <p className="text-xs sm:text-sm text-slate-300/90 max-w-3xl leading-relaxed">
              Watch how shifting target morphology metrics continuously reshapes the{' '}
              <strong className="text-sky-300 font-semibold">3D input massing</strong>, migrates
              activation across the{' '}
              <strong className="text-cyan-300 font-semibold">10×10 Self-Organising Map</strong>,
              retrieves matching{' '}
              <strong className="text-emerald-300 font-semibold">
                real-world 3D city blocks
              </strong>
              , and pinpoints their live geographic habitats across{' '}
              <strong className="text-white font-semibold">14,248 blocks in New York City</strong>.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <button
              onClick={() => setIsPlaying((p) => !p)}
              className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold border transition cursor-pointer ${
                isPlaying
                  ? 'bg-sky-500/15 border-sky-400/50 text-sky-200 hover:bg-sky-500/25'
                  : 'bg-slate-900 border-slate-700 text-slate-200 hover:border-sky-400'
              }`}
            >
              {isPlaying ? (
                <>
                  <Pause className="w-3.5 h-3.5" />
                  <span>Pause Live Morphing</span>
                </>
              ) : (
                <>
                  <Play className="w-3.5 h-3.5 fill-current text-sky-400" />
                  <span>Resume Live Morphing</span>
                </>
              )}
            </button>

            <button
              onClick={() => onEnterWorkbench(topMatch?.sampleIndex)}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-bold bg-gradient-to-r from-sky-500 to-emerald-500 hover:from-sky-400 hover:to-emerald-400 text-slate-950 shadow-lg shadow-sky-500/20 transition cursor-pointer"
            >
              <span>Launch Full SOM Workbench</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Urban Regime Keyframe Selector Bar */}
        <div className="max-w-[1600px] mx-auto mt-5 pt-3.5 border-t border-slate-800/70 flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="text-[11px] font-medium text-slate-400 mr-1 inline-flex items-center gap-1">
              <Sparkles className="w-3.5 h-3.5 text-sky-400" />
              <span>Urban Form Regimes:</span>
            </span>
            {keyframeVectors.map((kf, idx) => {
              const active = activePresetIdx === idx;
              return (
                <button
                  key={kf.id}
                  onClick={() => jumpToPreset(idx)}
                  title={kf.subtitle}
                  className={`px-2.5 py-1 rounded-lg text-xs font-medium border transition cursor-pointer ${
                    active
                      ? 'bg-sky-500/20 border-sky-400 text-sky-200 shadow-sm'
                      : 'bg-slate-900/80 border-slate-800 text-slate-400 hover:text-slate-200 hover:border-slate-700'
                  }`}
                >
                  {idx + 1}. {kf.label}
                </button>
              );
            })}
          </div>

          <span className="text-[11px] text-slate-400">
            {isPlaying
              ? 'Auto-morphing metrics continuously · Drag any slider below to take manual control'
              : 'Manual interactive mode · Drag sliders or click Resume Live Morphing'}
          </span>
        </div>
      </section>

      {/* Main 4-Column Synchronized Dynamic Theater */}
      <section className="max-w-[1600px] w-full mx-auto px-4 lg:px-8 py-5">
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-4 items-stretch">
          {/* STAGE 1 (3 cols): Dynamic Input Metrics & Parametric 3D Input Block */}
          <div className="xl:col-span-3 rounded-2xl border border-sky-500/30 bg-slate-900/65 p-3.5 flex flex-col gap-3 shadow-lg">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="w-5 h-5 rounded-md bg-sky-500/20 border border-sky-400/40 text-sky-300 text-[11px] font-bold flex items-center justify-center">
                  1
                </span>
                <div>
                  <h2 className="text-xs font-bold uppercase tracking-wider text-sky-300">
                    Input Metrics &amp; Target 3D Form
                  </h2>
                  <p className="text-[10px] text-slate-400">
                    Parametric massing morphs live with input UMIs
                  </p>
                </div>
              </div>
              <Sliders className="w-3.5 h-3.5 text-sky-400" />
            </div>

            {/* Live Morphing Parametric 3D Input Model */}
            <div className="relative h-[240px] rounded-xl overflow-hidden border border-slate-800 bg-[#070b14]">
              <ParametricInput3D metrics15d={liveMetrics} />
              <div className="absolute top-2 left-2.5 px-2 py-0.5 rounded bg-slate-900/85 border border-sky-500/35 text-[10px] font-semibold text-sky-300 pointer-events-none">
                SYNTHESIZED INPUT QUERY
              </div>
              <div className="absolute bottom-2 left-2.5 right-2.5 flex items-center justify-between text-[10px] font-mono text-slate-300 bg-slate-950/80 backdrop-blur px-2 py-1 rounded border border-slate-800/80 pointer-events-none">
                <span>FAR {liveMetrics[2].toFixed(2)}</span>
                <span>BCR {liveMetrics[1].toFixed(2)}</span>
                <span>WAH {liveMetrics[6].toFixed(0)}m</span>
                <span>{Math.round(liveMetrics[9])} bldgs</span>
              </div>
            </div>

            {/* Live Animated & Draggable Sliders */}
            <div className="space-y-2 flex-1 flex flex-col justify-between">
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
                    className="bg-slate-950/75 border border-slate-800/90 rounded-lg px-2.5 py-1.5"
                  >
                    <div className="flex items-center justify-between text-[11px] mb-1">
                      <span className="font-semibold text-slate-200">
                        {ind.id}{' '}
                        <span className="text-[10px] font-normal text-slate-400">{ind.name}</span>
                      </span>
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

          {/* STAGE 2 (2 cols): 10x10 SOM Neural Encoding Bridge */}
          <div className="xl:col-span-2 rounded-2xl border border-cyan-500/25 bg-slate-900/65 p-3.5 flex flex-col justify-between gap-3 shadow-lg">
            <div>
              <div className="flex items-center gap-2">
                <span className="w-5 h-5 rounded-md bg-cyan-500/20 border border-cyan-400/40 text-cyan-300 text-[11px] font-bold flex items-center justify-center">
                  2
                </span>
                <div>
                  <h2 className="text-xs font-bold uppercase tracking-wider text-cyan-300">
                    SOM Encoding
                  </h2>
                  <p className="text-[10px] text-slate-400">15D → 10×10 → 100D</p>
                </div>
              </div>
            </div>

            {/* Live 10x10 Neural Activation Grid */}
            <div className="my-auto space-y-2.5">
              <div className="aspect-square w-full max-w-[210px] mx-auto grid grid-cols-10 grid-rows-10 gap-0.5 p-1.5 rounded-xl bg-slate-950 border border-slate-800 shadow-inner">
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
                      className={`rounded-[2px] transition-colors duration-75 ${
                        isBmu
                          ? 'ring-2 ring-white shadow-[0_0_10px_#38bdf8] z-10 scale-110'
                          : ''
                      }`}
                    />
                  );
                })}
              </div>

              <div className="rounded-lg bg-slate-950/80 border border-slate-800 p-2.5 text-center space-y-1">
                <div className="text-[10px] uppercase tracking-wider text-slate-400">
                  Active Best Matching Unit
                </div>
                <div className="text-sm font-mono font-bold text-cyan-300">
                  Neuron ({Math.floor(liveRetrieval.bmu / 10)}, {liveRetrieval.bmu % 10})
                </div>
                <div className="text-[10px] text-slate-400">
                  {som.neuronCounts[liveRetrieval.bmu]} real blocks in cluster
                </div>
              </div>

              {/* Mini 100D SOMEncoding Wave */}
              <div className="rounded-lg bg-slate-950/80 border border-slate-800 p-2">
                <div className="text-[10px] text-slate-400 mb-1 flex justify-between">
                  <span>100D Distance Signature</span>
                  <span className="font-mono text-cyan-400">s(x̂)</span>
                </div>
                <div className="h-10 flex items-end gap-[1px]">
                  {Array.from({ length: 50 }, (_, i) => {
                    const v = liveRetrieval.somEncoding[i * 2];
                    const hPct = 15 + (1 - (v - minEnc) / encSpan) * 85;
                    return (
                      <div
                        key={i}
                        style={{ height: `${hPct}%` }}
                        className="flex-1 bg-cyan-400/75 rounded-t-[1px]"
                      />
                    );
                  })}
                </div>
              </div>
            </div>

            <div className="text-[10px] text-slate-400 text-center border-t border-slate-800/80 pt-2">
              Preserves full topological context beyond single-BMU lookup
            </div>
          </div>

          {/* STAGE 3 (4 cols): Retrieved Real-World NYC 3D City Blocks */}
          <div className="xl:col-span-4 rounded-2xl border border-emerald-500/30 bg-slate-900/65 p-3.5 flex flex-col gap-3 shadow-lg">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="w-5 h-5 rounded-md bg-emerald-500/20 border border-emerald-400/40 text-emerald-300 text-[11px] font-bold flex items-center justify-center">
                  3
                </span>
                <div>
                  <h2 className="text-xs font-bold uppercase tracking-wider text-emerald-300">
                    Retrieved Real NYC 3D City Blocks
                  </h2>
                  <p className="text-[10px] text-slate-400">
                    Closest real-world urban forms ranked by SOMEncoding distance
                  </p>
                </div>
              </div>
              {topMatch && (
                <span className="px-2 py-0.5 rounded-full text-[10px] font-mono font-semibold bg-emerald-500/15 text-emerald-300 border border-emerald-500/30">
                  #1 d = {topMatch.distance.toFixed(3)}
                </span>
              )}
            </div>

            {/* #1 Closest Real NYC 3D Block Interactive WebGL Viewport */}
            <div className="flex-1 min-h-[265px]">
              {topMatch && (
                <Block3DViewer
                  sampleIndex={topMatch.sampleIndex}
                  metrics15d={topMatchMetrics}
                  titleBadge="#1 BEST MATCH"
                />
              )}
            </div>

            {/* #2, #3, #4 Runners-Up Strip */}
            <div>
              <div className="flex items-center justify-between text-[10px] text-slate-400 mb-1.5">
                <span>Morphologically Diverse Alternatives (#2 – #4)</span>
                <span>Click any block to inspect in Workbench →</span>
              </div>
              <div className="grid grid-cols-3 gap-2">
                {liveRetrieval.items.slice(1, 4).map((item) => {
                  const m = engine.getBlockMetrics(item.sampleIndex);
                  return (
                    <button
                      key={item.sampleIndex}
                      onClick={() => onEnterWorkbench(item.sampleIndex)}
                      className="group rounded-xl bg-slate-950/80 border border-slate-800 hover:border-emerald-400/60 p-2 flex flex-col items-center transition cursor-pointer"
                    >
                      <div className="w-full flex items-center justify-between text-[9.5px] font-mono mb-0.5">
                        <span className="text-sky-300 font-bold">#{item.rank}</span>
                        <span className="text-emerald-300">d={item.distance.toFixed(3)}</span>
                      </div>
                      <BlockIsoPreview
                        sampleIndex={item.sampleIndex}
                        size={78}
                        colorMode="height"
                        darkBg={true}
                      />
                      <div className="w-full flex items-center justify-between text-[10px] font-mono text-slate-300 mt-1">
                        <span>AOI #{item.aoiId}</span>
                        <span className="text-slate-400">FAR {m[2].toFixed(1)}</span>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* STAGE 4 (3 cols): Live NYC Boroughs Spatial Map */}
          <div className="xl:col-span-3 rounded-2xl border border-amber-500/25 bg-slate-900/65 p-3.5 flex flex-col gap-3 shadow-lg">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="w-5 h-5 rounded-md bg-amber-500/20 border border-amber-400/40 text-amber-300 text-[11px] font-bold flex items-center justify-center">
                  4
                </span>
                <div>
                  <h2 className="text-xs font-bold uppercase tracking-wider text-amber-300">
                    NYC Spatial Habitat Map
                  </h2>
                  <p className="text-[10px] text-slate-400">
                    Live locations of retrieved blocks across 14,248 sites
                  </p>
                </div>
              </div>
              <MapPin className="w-3.5 h-3.5 text-amber-400" />
            </div>

            <div className="relative flex-1 min-h-[310px] rounded-xl overflow-hidden border border-slate-800 bg-[#060a13]">
              <FrontpageHeroMap
                locations={engine.locations}
                bmus={engine.getAllBmus('AllBlockMetric')}
                som={som}
                retrievedItems={liveRetrieval.items}
                onSelectSample={(sIdx) => onEnterWorkbench(sIdx)}
              />
              <div className="absolute bottom-2 left-2.5 right-2.5 flex items-center justify-between text-[10px] bg-slate-950/85 backdrop-blur px-2.5 py-1 rounded border border-slate-800 pointer-events-none">
                <span className="inline-flex items-center gap-1 text-emerald-300 font-medium">
                  <span className="w-2 h-2 rounded-full bg-emerald-400" /> #1 Best Match
                </span>
                <span className="inline-flex items-center gap-1 text-sky-300 font-medium">
                  <span className="w-2 h-2 rounded-full bg-sky-400" /> #2–#4 Matches
                </span>
              </div>
            </div>

            {/* Geographic Coordinates Readout of Top Retrieved Blocks */}
            <div className="rounded-lg bg-slate-950/80 border border-slate-800 p-2.5 space-y-1">
              <div className="text-[10px] font-semibold text-slate-300">
                Retrieved NYC Coordinates
              </div>
              {liveRetrieval.items.slice(0, 3).map((item) => {
                const lon = engine.locations[item.sampleIndex * 2];
                const lat = engine.locations[item.sampleIndex * 2 + 1];
                return (
                  <div
                    key={item.sampleIndex}
                    onClick={() => onEnterWorkbench(item.sampleIndex)}
                    className="flex items-center justify-between text-[10.5px] font-mono text-slate-400 hover:text-sky-300 cursor-pointer"
                  >
                    <span>
                      <strong className={item.rank === 1 ? 'text-emerald-300' : 'text-sky-300'}>
                        #{item.rank}
                      </strong>{' '}
                      AOI #{item.aoiId}
                    </span>
                    <span>
                      {lat.toFixed(4)}°N, {Math.abs(lon).toFixed(4)}°W
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Bottom Scientific Highlights & Open Science Section */}
      <section className="max-w-[1600px] w-full mx-auto px-4 lg:px-8 pb-8 pt-2">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="rounded-xl border border-slate-800/90 bg-slate-900/45 p-4 space-y-1.5">
            <div className="flex items-center gap-2 text-sky-300 text-xs font-bold uppercase tracking-wider">
              <Boxes className="w-4 h-4" />
              <span>14,248 3D Urban Blocks &amp; 15 UMIs</span>
            </div>
            <p className="text-xs text-slate-400 leading-relaxed">
              Comprehensive 3D block characterisation covering vertical height variation, surface
              exposure ratios (FAR, BCR, CAR, OSR), Delaunay inter-building spacing (GHWR), and 2D
              block geometry.
            </p>
          </div>

          <div className="rounded-xl border border-slate-800/90 bg-slate-900/45 p-4 space-y-1.5">
            <div className="flex items-center gap-2 text-cyan-300 text-xs font-bold uppercase tracking-wider">
              <Cpu className="w-4 h-4" />
              <span>100D Context-Aware SOMEncoding</span>
            </div>
            <p className="text-xs text-slate-400 leading-relaxed">
              Re-encodes urban blocks via full distance fields across trained 10×10 Kohonen SOMs,
              eliminating boundary discontinuities of single-BMU lookup and high-dimensional
              equidistance artefacts.
            </p>
          </div>

          <div className="rounded-xl border border-slate-800/90 bg-slate-900/45 p-4 flex flex-col justify-between gap-3">
            <div className="space-y-1.5">
              <div className="flex items-center gap-2 text-emerald-300 text-xs font-bold uppercase tracking-wider">
                <Github className="w-4 h-4" />
                <span>Open Dataset, SOM Models &amp; Workbench</span>
              </div>
              <p className="text-xs text-slate-400 leading-relaxed">
                Compare AllBlockMetric, OneBMC, Spacemate, and BlockShape side-by-side, inspect all
                9 paper benchmark prototypes, and export physical-meter 3D .OBJ models.
              </p>
            </div>
            <div className="flex items-center gap-3 pt-1">
              <button
                onClick={() => onEnterWorkbench(topMatch?.sampleIndex)}
                className="text-xs font-semibold text-sky-300 hover:text-sky-200 inline-flex items-center gap-1 cursor-pointer"
              >
                <span>Open Research Workbench</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
              <a
                href="https://github.com/chenyicai09/bidirectional-morphology-3d-block"
                target="_blank"
                rel="noreferrer"
                className="text-xs font-semibold text-slate-300 hover:text-white inline-flex items-center gap-1"
              >
                <span>GitHub Repo &amp; Raw Data</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
