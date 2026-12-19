import React, { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowUpRight, Pause, Play } from 'lucide-react';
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
  anchorCaseNum: number;
}

const REGIME_PRESETS: UrbanRegimePreset[] = [
  { id: 'courtyard', label: 'Courtyard', anchorCaseNum: 1 },
  { id: 'linear', label: 'Linear', anchorCaseNum: 2 },
  { id: 'midrise', label: 'Mid-Rise', anchorCaseNum: 3 },
  { id: 'towerpark', label: 'Towers', anchorCaseNum: 5 },
  { id: 'highrise', label: 'High-Rise', anchorCaseNum: 7 },
];

const HERO_SLIDER_INDICES = [2, 1, 6, 5, 9, 14]; // FAR, BCR, WAH, SDH, NOB, BSS

export const PromotionalFrontpage: React.FC<PromotionalFrontpageProps> = ({
  engine,
  onEnterWorkbench,
}) => {
  const { meta } = engine;
  const som = meta.somModels.AllBlockMetric;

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
  const [activeMetricFocus, setActiveMetricFocus] = useState<number>(2);
  const [liveMetrics, setLiveMetrics] = useState<number[]>(() =>
    keyframeVectors[0] ? [...keyframeVectors[0].metrics] : new Array(15).fill(1)
  );

  const animStateRef = useRef<{ segIdx: number; segStartMs: number }>({
    segIdx: 0,
    segStartMs: performance.now(),
  });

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

  const handleHeroSliderChange = (indIdx: number, newVal: number) => {
    setIsPlaying(false);
    setActiveMetricFocus(indIdx);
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
    <div className="relative h-screen w-screen overflow-hidden studio-canvas-bg text-[#111317] flex flex-col px-6 lg:px-8 py-3.5 gap-3 select-none">
      {/* Subtle architectural floor grid */}
      <div className="pointer-events-none absolute inset-0 studio-floor-grid" />

      {/* Minimalist Silver-Grey Studio Header */}
      <header className="relative z-10 flex flex-wrap items-center justify-between gap-4 shrink-0 pb-1.5 border-b border-[#111317]/20">
        <div className="flex flex-col gap-0.5">
          <h1 className="text-xl sm:text-2xl lg:text-[25px] font-extrabold tracking-tight uppercase leading-none text-[#111317]">
            Morphology Metrics <span className="font-light text-[#5E646C]">↔</span> 3D City Blocks
          </h1>
          <a
            href="https://doi.org/10.1016/j.scs.2025.106441"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1 w-fit text-[11px] font-medium text-[#4A5058] hover:text-[#111317] hover:underline transition"
          >
            <span>
              Relevant paper was published in <span className="italic">Sustainable Cities and Society</span>, 2025
            </span>
            <ArrowUpRight className="w-3 h-3 shrink-0" />
          </a>
        </div>

        {/* Sharp Architectural Regime Selector + Play/Pause + Solid Black Workbench Button */}
        <div className="flex items-center gap-2 flex-wrap">
          <div className="hidden md:flex items-center border border-[#111317]/30">
            {keyframeVectors.map((kf, idx) => {
              const active = activePresetIdx === idx;
              return (
                <button
                  key={kf.id}
                  onClick={() => jumpToPreset(idx)}
                  className={`px-2.5 py-1 text-xs font-semibold uppercase tracking-wide transition cursor-pointer ${
                    active
                      ? 'bg-[#111317] text-white'
                      : 'text-[#3A3F47] hover:text-[#111317] hover:bg-black/5'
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
            className={`p-1.5 border transition cursor-pointer ${
              isPlaying
                ? 'bg-[#111317] border-[#111317] text-white'
                : 'border-[#111317]/35 text-[#111317] hover:bg-[#111317] hover:text-white'
            }`}
          >
            {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5 fill-current" />}
          </button>

          <button
            onClick={() => onEnterWorkbench(topMatch?.sampleIndex)}
            className="inline-flex items-center gap-1.5 px-4 py-1.5 bg-[#111317] hover:bg-[#272B33] text-white text-xs font-bold uppercase tracking-wider transition cursor-pointer"
          >
            <span>SOM Workbench</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </header>

      {/* ORIGINAL 4-COLUMN WINDOW LAYOUT (Restored 100%, framed in minimalist Swiss hairline chrome) */}
      <div className="relative z-10 flex-1 min-h-0 grid grid-cols-1 xl:grid-cols-12 gap-3.5">
        {/* WINDOW 01 (3 cols): INPUT METRICS & ORIGINAL 3D INPUT MODEL */}
        <div className="xl:col-span-3 border border-[#111317]/28 bg-[#D6DAE0]/75 backdrop-blur-sm p-3.5 flex flex-col gap-2.5 min-h-0">
          <div className="flex items-baseline justify-between shrink-0">
            <h2 className="text-sm font-black uppercase tracking-wider text-[#111317]">
              <span className="text-[#6C727A] mr-1.5 font-mono">01</span>Input Metrics
            </h2>
            <span className="text-[10.5px] font-mono font-semibold text-[#5E646C] uppercase">
              {keyframeVectors[activePresetIdx]?.label}
            </span>
          </div>

          {/* Original Solid-Shaded Height-Colored 3D Input Model */}
          <div className="relative flex-1 min-h-[175px] overflow-hidden border border-[#111317]/35 bg-[#070b14]">
            <ParametricInput3D metrics15d={liveMetrics} />
          </div>

          {/* 6 Input Metric Sliders styled in Reference-Image Solid-Black-Bar + 1px Hairline Track */}
          <div className="space-y-1 shrink-0">
            {HERO_SLIDER_INDICES.map((indIdx) => {
              const ind = meta.indicators[indIdx];
              const val = liveMetrics[indIdx];
              const minV = ind.p01;
              const maxV = ind.p99;
              const pct = Math.max(0, Math.min(100, ((val - minV) / (maxV - minV)) * 100));
              const step = ind.id === 'NOB' ? 1 : maxV > 20 ? 0.5 : 0.01;
              const isFocused = activeMetricFocus === indIdx;

              return (
                <div
                  key={ind.id}
                  onMouseEnter={() => setActiveMetricFocus(indIdx)}
                  className="pt-0.5"
                >
                  <div
                    className={`flex items-center justify-between px-2.5 py-1 text-xs transition-colors ${
                      isFocused
                        ? 'bg-[#111317] text-white font-bold'
                        : 'text-[#262A30] font-semibold'
                    }`}
                  >
                    <span>{ind.id}</span>
                    <span className="font-mono text-[11px]">
                      {ind.id === 'NOB' ? Math.round(val) : val.toFixed(2)}
                      {ind.unit !== '-' && ind.unit !== 'count' ? ` ${ind.unit}` : ''}
                    </span>
                  </div>
                  <div className="relative h-3.5 flex items-center px-1">
                    <div className="w-full h-[1px] bg-[#111317]/30 relative">
                      <div
                        style={{ left: `calc(${pct}% - 8px)` }}
                        className="absolute -top-[1.5px] w-4 h-[3.5px] bg-[#111317]"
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

        {/* WINDOW 02 (2 cols): ORIGINAL COLORFUL 10x10 SOM & 100D EMBEDDING VECTORS */}
        <div className="xl:col-span-2 border border-[#111317]/28 bg-[#D6DAE0]/75 backdrop-blur-sm p-3.5 flex flex-col justify-between gap-2.5 min-h-0">
          <div className="flex items-start justify-between gap-2 shrink-0">
            <h2 className="text-[12.5px] leading-snug font-black uppercase tracking-wide text-[#111317]">
              <span className="text-[#6C727A] mr-1.5 font-mono">02</span>Encoding Methods Based on Self-Organizing Map
            </h2>
            <span className="text-[11px] font-mono font-bold text-[#111317] shrink-0 pt-0.5">10×10</span>
          </div>

          <div className="my-auto space-y-3.5">
            {/* Restored Original Colorful RGB + Glowing BMU 10x10 SOM Grid */}
            <div className="aspect-square w-full mx-auto grid grid-cols-10 grid-rows-10 gap-0.5 p-1.5 bg-slate-950 border border-[#111317]/40">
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
                    className={`rounded-[1px] ${
                      isBmu
                        ? 'ring-2 ring-white shadow-[0_0_12px_#38bdf8] z-10 scale-110'
                        : ''
                    }`}
                  />
                );
              })}
            </div>

            <div className="bg-[#111317] text-white py-2.5 px-2 text-center">
              <div className="text-lg font-mono font-black">
                ({Math.floor(liveRetrieval.bmu / 10)}, {liveRetrieval.bmu % 10})
              </div>
              <div className="text-[9.5px] font-semibold uppercase tracking-widest text-white/65 mt-0.5">
                BMU NEURON · {som.neuronCounts[liveRetrieval.bmu]} BLOCKS
              </div>
            </div>

            {/* Restored Original 100D Distance Signature Wave */}
            <div className="bg-slate-950 border border-[#111317]/40 p-2.5">
              <div className="flex items-center justify-between gap-1 text-[9.5px] font-mono font-bold text-slate-400 mb-1.5">
                <span className="tracking-tight">100D EMBEDDING VECTORS</span>
                <span className="text-cyan-300 shrink-0">s(x̂)</span>
              </div>
              <div className="h-14 flex items-end gap-[1px]">
                {Array.from({ length: 50 }, (_, i) => {
                  const v = liveRetrieval.somEncoding[i * 2];
                  const hPct = 14 + (1 - (v - minEnc) / encSpan) * 86;
                  return (
                    <div
                      key={i}
                      style={{ height: `${hPct}%` }}
                      className="flex-1 bg-cyan-400/85"
                    />
                  );
                })}
              </div>
            </div>
          </div>

          <div className="text-center font-mono text-[10px] font-bold text-[#4E545C] shrink-0">
            14,248 NEW YORK CITY BLOCKS
          </div>
        </div>

        {/* WINDOW 03 (4 cols): ORIGINAL SOLID-SHADED RETRIEVED 3D BLOCKS */}
        <div className="xl:col-span-4 border border-[#111317]/28 bg-[#D6DAE0]/75 backdrop-blur-sm p-3.5 flex flex-col gap-2.5 min-h-0">
          <div className="flex items-baseline justify-between shrink-0">
            <h2 className="text-sm font-black uppercase tracking-wider text-[#111317]">
              <span className="text-[#6C727A] mr-1.5 font-mono">03</span>Retrieved Blocks
            </h2>
            {topMatch && (
              <span className="px-2 py-0.5 bg-[#111317] text-white text-[10.5px] font-mono font-bold">
                d = {topMatch.distance.toFixed(3)}
              </span>
            )}
          </div>

          {/* Restored Original Solid-Shaded Height-Colored Block3DViewer */}
          <div className="flex-1 min-h-[210px] border border-[#111317]/35 overflow-hidden">
            {topMatch && (
              <Block3DViewer
                sampleIndex={topMatch.sampleIndex}
                metrics15d={topMatchMetrics}
                titleBadge="#1 MATCH"
              />
            )}
          </div>

          {/* Restored Original Solid Height-Colored #2-#4 3D Cards */}
          <div className="grid grid-cols-3 gap-2.5 shrink-0">
            {liveRetrieval.items.slice(1, 4).map((item) => (
              <button
                key={item.sampleIndex}
                onClick={() => onEnterWorkbench(item.sampleIndex)}
                className="bg-slate-950 border border-[#111317]/40 hover:border-[#111317] p-2 flex flex-col items-center transition cursor-pointer"
              >
                <div className="w-full flex items-center justify-between text-[10px] font-mono font-bold mb-0.5">
                  <span className="text-sky-300">#{item.rank}</span>
                  <span className="text-emerald-300">{item.distance.toFixed(3)}</span>
                </div>
                <BlockIsoPreview
                  sampleIndex={item.sampleIndex}
                  size={82}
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

        {/* WINDOW 04 (3 cols): ORIGINAL SOM-COLORED NEW YORK CITY MAP WITH RADAR BEACONS */}
        <div className="xl:col-span-3 border border-[#111317]/28 bg-[#D6DAE0]/75 backdrop-blur-sm p-3.5 flex flex-col gap-2.5 min-h-0">
          <div className="flex items-baseline justify-between shrink-0">
            <h2 className="text-sm font-black uppercase tracking-wider text-[#111317]">
              <span className="text-[#6C727A] mr-1.5 font-mono">04</span>New York City Map
            </h2>
            {topMatch && (
              <span className="px-2 py-0.5 bg-[#111317] text-white text-[10.5px] font-mono font-bold">
                AOI #{topMatch.aoiId}
              </span>
            )}
          </div>

          <div className="relative flex-1 min-h-[250px] overflow-hidden border border-[#111317]/40 bg-[#060a13]">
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
