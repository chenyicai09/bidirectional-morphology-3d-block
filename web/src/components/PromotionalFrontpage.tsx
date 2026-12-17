import React, { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowUpRight, Download, Pause, Play } from 'lucide-react';
import { blockStore, triggerObjDownload } from '../lib/blockStore';
import type { SomRetrievalEngine } from '../lib/somEngine';
import { Block3DViewer, type StudioRenderStyle } from './Block3DViewer';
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
  { id: 'triangular', label: 'Wedge', anchorCaseNum: 9 },
  { id: 'highrise', label: 'High-Rise', anchorCaseNum: 7 },
];

const HERO_SLIDER_INDICES = [2, 1, 6, 5, 9, 14]; // FAR, BCR, WAH, SDH, NOB, BSS

/** Minimalist geometric SVG wireframe icons matching the "Forms" strip in the reference UI */
const PrototypeGlyph: React.FC<{ index: number; active: boolean }> = ({ index, active }) => {
  const stroke = active ? '#111317' : 'rgba(17,19,23,0.38)';
  const sw = active ? 1.5 : 1.1;
  switch (index) {
    case 0: // Courtyard cube
      return (
        <svg viewBox="0 0 22 22" className="w-5 h-5">
          <polygon points="11,2 20,7 11,12 2,7" fill="none" stroke={stroke} strokeWidth={sw} />
          <polyline points="2,7 2,15 11,20 20,15 20,7" fill="none" stroke={stroke} strokeWidth={sw} />
          <line x1="11" y1="12" x2="11" y2="20" stroke={stroke} strokeWidth={sw} />
        </svg>
      );
    case 1: // Linear bar
      return (
        <svg viewBox="0 0 22 22" className="w-5 h-5">
          <polygon points="4,8 16,3 20,6 8,11" fill="none" stroke={stroke} strokeWidth={sw} />
          <polyline points="4,8 4,14 8,17 20,12 20,6" fill="none" stroke={stroke} strokeWidth={sw} />
          <line x1="8" y1="11" x2="8" y2="17" stroke={stroke} strokeWidth={sw} />
        </svg>
      );
    case 2: // Stepped mid-rise
      return (
        <svg viewBox="0 0 22 22" className="w-5 h-5">
          <rect x="3" y="9" width="5" height="10" fill="none" stroke={stroke} strokeWidth={sw} />
          <rect x="8" y="4" width="6" height="15" fill="none" stroke={stroke} strokeWidth={sw} />
          <rect x="14" y="11" width="5" height="8" fill="none" stroke={stroke} strokeWidth={sw} />
        </svg>
      );
    case 3: // Towers
      return (
        <svg viewBox="0 0 22 22" className="w-5 h-5">
          <ellipse cx="11" cy="5" rx="5" ry="2.2" fill="none" stroke={stroke} strokeWidth={sw} />
          <path d="M6,5 v11 c0,1.2 2.2,2.2 5,2.2 s5,-1 5,-2.2 V5" fill="none" stroke={stroke} strokeWidth={sw} />
          <ellipse cx="11" cy="10.5" rx="5" ry="2" fill="none" stroke={stroke} strokeWidth={sw * 0.8} />
        </svg>
      );
    case 4: // Wedge / Pyramid
      return (
        <svg viewBox="0 0 22 22" className="w-5 h-5">
          <polygon points="11,3 20,17 11,19 2,17" fill="none" stroke={stroke} strokeWidth={sw} />
          <line x1="11" y1="3" x2="11" y2="19" stroke={stroke} strokeWidth={sw} />
        </svg>
      );
    default: // High-Rise cluster
      return (
        <svg viewBox="0 0 22 22" className="w-5 h-5">
          <circle cx="6" cy="16" r="1.2" fill={stroke} />
          <circle cx="11" cy="11" r="1.2" fill={stroke} />
          <circle cx="16" cy="6" r="1.2" fill={stroke} />
          <line x1="6" y1="16" x2="16" y2="6" stroke={stroke} strokeWidth={sw} strokeDasharray="2 2" />
        </svg>
      );
  }
};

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
  const [activeMetricFocus, setActiveMetricFocus] = useState<number>(2); // Default highlight on FAR (like solid black "Rotation" bar)
  const [activeRankIdx, setActiveRankIdx] = useState<number>(0); // Which of #1..#4 sits on center turntable
  const [centerStyle, setCenterStyle] = useState<StudioRenderStyle>('wireframe');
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
      setActiveRankIdx(0);
    }, 55);

    return () => window.clearInterval(timer);
  }, [isPlaying, keyframeVectors]);

  // Exact real AllBlockMetric SOM calculation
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
    setActiveRankIdx(0);
    animStateRef.current.segIdx = idx;
    setLiveMetrics([...keyframeVectors[idx].metrics]);
  };

  const handleHeroSliderChange = (indIdx: number, newVal: number) => {
    setIsPlaying(false);
    setActiveMetricFocus(indIdx);
    setActiveRankIdx(0);
    setLiveMetrics((prev) => {
      const next = [...prev];
      next[indIdx] = newVal;
      return next;
    });
  };

  const featuredItem = liveRetrieval.items[activeRankIdx] ?? liveRetrieval.items[0];
  const featuredBlock = featuredItem ? blockStore.get(featuredItem.sampleIndex) : undefined;

  let minEnc = Infinity,
    maxEnc = -Infinity;
  for (let k = 0; k < 100; k++) {
    const v = liveRetrieval.somEncoding[k];
    if (v < minEnc) minEnc = v;
    if (v > maxEnc) maxEnc = v;
  }
  const encSpan = Math.max(maxEnc - minEnc, 1e-6);

  return (
    <div className="relative h-screen w-screen overflow-hidden studio-canvas-bg text-[#111317] flex flex-col justify-between px-7 lg:px-11 py-6 select-none">
      {/* Subtle architectural perspective grid on the lower studio floor */}
      <div className="pointer-events-none absolute inset-0 studio-floor-grid" />

      {/* TOP BAR (Exact visual homage to "Sat  ——  19 January .................. 2019") */}
      <header className="relative z-20 flex items-center justify-between">
        <div className="flex items-center gap-5">
          <span className="text-sm font-semibold tracking-tight text-[#111317]">SCS</span>
          <span className="w-8 h-[1px] bg-[#111317]/45 inline-block" />
          <h1 className="text-sm sm:text-base font-semibold tracking-tight text-[#111317]">
            Morphology Metrics &amp; 3D City Blocks
          </h1>
          <a
            href="https://doi.org/10.1016/j.scs.2025.106441"
            target="_blank"
            rel="noreferrer"
            className="hidden md:inline-flex items-center gap-1 text-xs text-[#5E646C] hover:text-[#111317] transition"
          >
            <span>10.1016/j.scs.2025.106441</span>
            <ArrowUpRight className="w-3 h-3" />
          </a>
        </div>

        <div className="flex items-center gap-5">
          <button
            onClick={() => setIsPlaying((p) => !p)}
            title={isPlaying ? 'Pause Live Morphing' : 'Resume Live Morphing'}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-[#4E545C] hover:text-[#111317] transition cursor-pointer"
          >
            {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5 fill-current" />}
            <span>{isPlaying ? 'Live' : 'Paused'}</span>
          </button>

          <button
            onClick={() => onEnterWorkbench(featuredItem?.sampleIndex)}
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 bg-[#111317] hover:bg-[#262A32] text-white text-xs font-semibold tracking-wide transition cursor-pointer"
          >
            <span>SOM Workbench</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </button>

          <span className="hidden sm:inline text-sm font-semibold tracking-tight text-[#111317]">
            2025
          </span>
        </div>
      </header>

      {/* MAIN FLOATING 3-ZONE STUDIO CANVAS (Frameless, zero heavy boxed cards!) */}
      <div className="relative z-10 flex-1 min-h-0 grid grid-cols-12 items-center gap-4">
        {/* LEFT FLOATING HUD (Forms + Input Query Wireframe + Solid-Black-Bar Metric Tools) */}
        <div className="col-span-12 lg:col-span-3 flex flex-col justify-center gap-5 max-w-[260px]">
          {/* "Forms" Geometric Prototype Strip */}
          <div>
            <div className="text-[11px] font-medium text-[#6C727A] mb-2.5">Forms</div>
            <div className="flex items-center gap-3.5">
              {keyframeVectors.map((kf, idx) => {
                const active = activePresetIdx === idx;
                return (
                  <button
                    key={kf.id}
                    onClick={() => jumpToPreset(idx)}
                    title={kf.label}
                    className="p-1 transition-transform hover:scale-110 cursor-pointer"
                  >
                    <PrototypeGlyph index={idx} active={active} />
                  </button>
                );
              })}
            </div>
          </div>

          {/* Frameless Floating Input Query 3D Massing */}
          <div>
            <div className="flex items-baseline justify-between mb-1">
              <span className="text-[11px] font-medium text-[#6C727A]">Input Query</span>
              <span className="text-[10px] font-mono text-[#5E646C]">
                {keyframeVectors[activePresetIdx]?.label}
              </span>
            </div>
            <div className="h-[138px] w-full -ml-2">
              <ParametricInput3D metrics15d={liveMetrics} />
            </div>
          </div>

          {/* "Metrics" Stack (Solid #111317 black active bar + 1px hairline sliders!) */}
          <div>
            <div className="text-[11px] font-medium text-[#6C727A] mb-2">Input Metrics</div>
            <div className="space-y-1.5">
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
                    className="group"
                  >
                    <div
                      className={`flex items-center justify-between px-3 py-1.5 text-xs transition-colors ${
                        isFocused
                          ? 'bg-[#111317] text-white font-semibold'
                          : 'text-[#3A3F47] hover:text-[#111317] font-medium'
                      }`}
                    >
                      <span>{ind.id}</span>
                      <span className="font-mono text-[11px]">
                        {ind.id === 'NOB' ? Math.round(val) : val.toFixed(2)}
                        {ind.unit !== '-' && ind.unit !== 'count' ? ` ${ind.unit}` : ''}
                      </span>
                    </div>

                    {/* Reference-image 1px hairline slider with flat black bar indicator */}
                    <div className="relative h-3.5 flex items-center px-1">
                      <div className="w-full h-[1px] bg-[#111317]/28 relative">
                        <div
                          style={{
                            left: `calc(${pct}% - 8px)`,
                          }}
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
        </div>

        {/* CENTER HERO STAGE: Large Floating Real NYC 3D City Block + Turntable Arc + Rotation 35° */}
        <div className="col-span-12 lg:col-span-6 h-full min-h-[420px] flex flex-col items-center justify-center relative">
          {/* Top minimal technical caption & view style toggles */}
          <div className="flex items-center gap-4 z-20 mb-1">
            {featuredItem && (
              <div className="flex items-center gap-2.5 text-xs">
                <span className="px-2 py-0.5 bg-[#111317] text-white font-mono font-semibold text-[11px]">
                  #{featuredItem.rank} · AOI {featuredItem.aoiId}
                </span>
                <span className="font-mono text-[#4E545C]">
                  d = {featuredItem.distance.toFixed(3)}
                </span>
              </div>
            )}

            <div className="flex items-center border border-[#111317]/28 text-[11px]">
              {(['wireframe', 'studio', 'height'] as StudioRenderStyle[]).map((st) => (
                <button
                  key={st}
                  onClick={() => setCenterStyle(st)}
                  className={`px-2 py-0.5 capitalize transition cursor-pointer ${
                    centerStyle === st
                      ? 'bg-[#111317] text-white font-semibold'
                      : 'text-[#4E545C] hover:text-[#111317]'
                  }`}
                >
                  {st}
                </button>
              ))}
            </div>

            {featuredBlock && (
              <button
                onClick={() => triggerObjDownload(featuredBlock)}
                title="Download .OBJ"
                className="p-1 border border-[#111317]/28 hover:bg-[#111317] hover:text-white text-[#111317] transition cursor-pointer"
              >
                <Download className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          <div className="w-full flex-1 min-h-0">
            {featuredItem && (
              <Block3DViewer
                sampleIndex={featuredItem.sampleIndex}
                framelessTurntable={true}
                renderStyleOverride={centerStyle}
              />
            )}
          </div>
        </div>

        {/* RIGHT FLOATING HUD: 2x2 Square Tiles ("Spot / Area / Target / Sun" homage) + SOM 10x10 + NYC Map */}
        <div className="col-span-12 lg:col-span-3 flex flex-col justify-center gap-5 max-w-[270px] ml-auto w-full">
          {/* 2x2 Square Architectural Tiles for Top-4 Retrieved Real NYC Blocks */}
          <div>
            <div className="flex items-baseline justify-between mb-2">
              <span className="text-[11px] font-medium text-[#6C727A]">Similar Blocks</span>
              <span className="text-[10px] font-mono text-[#5E646C]">Top 4</span>
            </div>

            <div className="grid grid-cols-2 gap-2">
              {liveRetrieval.items.slice(0, 4).map((item, idx) => {
                const isSelected = activeRankIdx === idx;
                return (
                  <button
                    key={item.sampleIndex}
                    onClick={() => {
                      setIsPlaying(false);
                      setActiveRankIdx(idx);
                    }}
                    className={`relative aspect-square p-2 flex flex-col justify-between transition cursor-pointer overflow-hidden ${
                      isSelected
                        ? 'bg-[#111317] text-white border border-[#111317]'
                        : 'bg-transparent text-[#111317] border border-[#111317]/32 hover:border-[#111317]'
                    }`}
                  >
                    {/* Subtle soft white spotlight glow in top-right of active black tile (exact homage to "Spot"!) */}
                    {isSelected && (
                      <div className="pointer-events-none absolute top-2.5 right-2.5 w-3.5 h-2 rounded-full bg-white/95 blur-[2px]" />
                    )}

                    <div className="w-full flex items-center justify-between text-[10px] font-mono z-10">
                      <span className="font-semibold">#{item.rank}</span>
                      {!isSelected && (
                        <span className="text-[#5E646C]">{item.distance.toFixed(3)}</span>
                      )}
                    </div>

                    <div className="mx-auto my-auto">
                      <BlockIsoPreview
                        sampleIndex={item.sampleIndex}
                        size={68}
                        colorMode="wireframe"
                        darkBg={isSelected}
                      />
                    </div>

                    <div className="w-full flex items-center justify-between text-[10px] z-10">
                      <span className="font-semibold">AOI {item.aoiId}</span>
                      {isSelected && (
                        <span className="font-mono text-white/70">{item.distance.toFixed(3)}</span>
                      )}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* SOM 10x10 Monochrome Dot/Cell Matrix + NYC Stipple Map Side-by-Side */}
          <div className="grid grid-cols-12 gap-3 items-start">
            {/* SOM 10x10 Matrix */}
            <div className="col-span-5">
              <div className="flex items-baseline justify-between mb-1.5">
                <span className="text-[11px] font-medium text-[#6C727A]">SOM</span>
                <span className="text-[10px] font-mono font-semibold text-[#111317]">
                  ({Math.floor(liveRetrieval.bmu / 10)},{liveRetrieval.bmu % 10})
                </span>
              </div>
              <div className="aspect-square w-full grid grid-cols-10 grid-rows-10 gap-[1.5px] p-1.5 border border-[#111317]/32">
                {Array.from({ length: 100 }, (_, k) => {
                  const sim = Math.pow(1 - (liveRetrieval.somEncoding[k] - minEnc) / encSpan, 2.8);
                  const isBmu = k === liveRetrieval.bmu;
                  const alpha = (0.08 + sim * 0.78).toFixed(2);
                  return (
                    <div
                      key={k}
                      style={{
                        backgroundColor: isBmu ? '#111317' : `rgba(17, 19, 23, ${alpha})`,
                      }}
                      className={isBmu ? 'ring-1 ring-[#111317] scale-125 z-10' : ''}
                    />
                  );
                })}
              </div>
              <div className="text-[9.5px] font-mono text-[#5E646C] mt-1.5">
                {som.neuronCounts[liveRetrieval.bmu]} blocks
              </div>
            </div>

            {/* Frameless NYC 14,248-Block Stipple Map */}
            <div className="col-span-7">
              <div className="flex items-baseline justify-between mb-1.5">
                <span className="text-[11px] font-medium text-[#6C727A]">NYC Location</span>
                {featuredBlock && (
                  <span className="text-[9.5px] font-mono text-[#5E646C]">
                    {featuredBlock.lat.toFixed(2)}°N
                  </span>
                )}
              </div>
              <div className="h-[148px] w-full border border-[#111317]/32">
                <FrontpageHeroMap
                  locations={engine.locations}
                  numBlocks={meta.numBlocks}
                  retrievedItems={liveRetrieval.items}
                  activeRankIdx={activeRankIdx}
                  onSelectRank={(rIdx) => {
                    setIsPlaying(false);
                    setActiveRankIdx(rIdx);
                  }}
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* BOTTOM ARCHITECTURAL STAMP BAR (Exact homage to "END / IS / UI ." square stamp in reference image!) */}
      <footer className="relative z-20 flex items-end justify-between pointer-events-none">
        <div className="w-12 h-12 border border-[#111317]/65 p-1.5 flex flex-col justify-between text-[9.5px] font-extrabold leading-[1.05] tracking-wider text-[#111317]">
          <span>SOM</span>
          <span>3D</span>
          <div className="flex items-center justify-between">
            <span>NYC</span>
            <span className="w-1 h-1 bg-[#111317] inline-block" />
          </div>
        </div>

        {featuredBlock && (
          <div className="text-[11px] font-mono text-[#5E646C]">
            {featuredBlock.lat.toFixed(4)}°N — {Math.abs(featuredBlock.lon).toFixed(4)}°W ·{' '}
            {featuredBlock.buildings.length} Buildings
          </div>
        )}
      </footer>
    </div>
  );
};
