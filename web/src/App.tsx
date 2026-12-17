import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRightLeft,
  ArrowUpRight,
  Columns4,
  Dices,
  Eye,
  Play,
  Search,
  Sliders,
  Table2,
  Target,
} from 'lucide-react';
import type {
  AppMetadata,
  MetricSetId,
  RetrievalMethod,
  RetrievalResponse,
} from './types';
import { blockStore } from './lib/blockStore';
import { METRIC_SET_ORDER, SomRetrievalEngine } from './lib/somEngine';
import { Block3DViewer } from './components/Block3DViewer';
import { BlockIsoPreview } from './components/BlockIsoPreview';
import { SomGridExplorer } from './components/SomGridExplorer';
import { SomEncodingVisualizer } from './components/SomEncodingVisualizer';
import { NycSpatialMap } from './components/NycSpatialMap';
import { CorrelationMatrixModal } from './components/CorrelationMatrixModal';
import { PromotionalFrontpage } from './components/PromotionalFrontpage';

export const App: React.FC = () => {
  const [engine, setEngine] = useState<SomRetrievalEngine | null>(null);
  const [loadingMsg, setLoadingMsg] = useState<string>('Loading NYC 14,248 3D Blocks & SOM Models...');
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const [activePage, setActivePage] = useState<'frontpage' | 'workbench'>('frontpage');
  const [metricSetId, setMetricSetId] = useState<MetricSetId>('AllBlockMetric');
  const [queryMode, setQueryMode] = useState<'block' | 'sliders'>('block');
  const [retrievalMethod, setRetrievalMethod] = useState<RetrievalMethod>('somEncoding');
  const [compareAllSets, setCompareAllSets] = useState<boolean>(false);
  const [showCorrModal, setShowCorrModal] = useState<boolean>(false);

  const [isAutoCarousel, setIsAutoCarousel] = useState<boolean>(true);
  const [carouselIdx, setCarouselIdx] = useState<number>(0);
  const [targetSampleIndex, setTargetSampleIndex] = useState<number>(12056);
  const [inspectedSampleIndex, setInspectedSampleIndex] = useState<number>(12056);
  const [customMetrics, setCustomMetrics] = useState<number[]>(new Array(15).fill(0));
  const [aoiSearchInput, setAoiSearchInput] = useState<string>('');

  useEffect(() => {
    let cancelled = false;
    async function boot() {
      try {
        const [metaRes, metricsRes, locRes] = await Promise.all([
          fetch('./data/app_metadata.json'),
          fetch('./data/metrics_15d.bin'),
          fetch('./data/locations.bin'),
          blockStore.loadPreviewBundle('./data/som_previews.bin'),
        ]);
        if (!metaRes.ok || !metricsRes.ok || !locRes.ok) {
          throw new Error('Failed to load dataset files.');
        }
        const meta: AppMetadata = await metaRes.json();
        const metricsBuf = await metricsRes.arrayBuffer();
        const locBuf = await locRes.arrayBuffer();

        if (cancelled) return;
        const eng = new SomRetrievalEngine(
          meta,
          new Float32Array(metricsBuf),
          new Float32Array(locBuf)
        );
        setEngine(eng);
        const initSample = meta.benchmarkCases[0]?.sampleIndex ?? 12056;
        setTargetSampleIndex(initSample);
        setInspectedSampleIndex(initSample);
        setCustomMetrics(eng.getBlockMetrics(initSample));
      } catch (err) {
        if (!cancelled) {
          setErrorMsg(err instanceof Error ? err.message : String(err));
        }
      } finally {
        if (!cancelled) setLoadingMsg('');
      }
    }
    boot();
    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    if (!engine || !isAutoCarousel || activePage !== 'workbench') return;
    const cases = engine.meta.benchmarkCases;
    if (!cases || cases.length === 0) return;

    const timer = window.setInterval(() => {
      setCarouselIdx((prev) => {
        const nextIdx = (prev + 1) % cases.length;
        const nextSample = cases[nextIdx].sampleIndex;
        setQueryMode('block');
        setTargetSampleIndex(nextSample);
        setInspectedSampleIndex(nextSample);
        setCustomMetrics(engine.getBlockMetrics(nextSample));
        return nextIdx;
      });
    }, 2200);

    return () => window.clearInterval(timer);
  }, [engine, isAutoCarousel, activePage]);

  const selectTargetBlock = (sampleIdx: number) => {
    if (!engine) return;
    setIsAutoCarousel(false);
    setQueryMode('block');
    setTargetSampleIndex(sampleIdx);
    setInspectedSampleIndex(sampleIdx);
    setCustomMetrics(engine.getBlockMetrics(sampleIdx));
    const matchedCaseIdx = engine.meta.benchmarkCases.findIndex((c) => c.sampleIndex === sampleIdx);
    if (matchedCaseIdx >= 0) setCarouselIdx(matchedCaseIdx);
  };

  const inspectBlock = (sampleIdx: number) => {
    setIsAutoCarousel(false);
    setInspectedSampleIndex(sampleIdx);
  };

  const resumeAutoCarousel = () => {
    if (!engine) return;
    const cases = engine.meta.benchmarkCases;
    if (!cases.length) return;
    const sIdx = cases[carouselIdx]?.sampleIndex ?? cases[0].sampleIndex;
    setQueryMode('block');
    setTargetSampleIndex(sIdx);
    setInspectedSampleIndex(sIdx);
    setCustomMetrics(engine.getBlockMetrics(sIdx));
    setIsAutoCarousel(true);
  };

  const activeRetrieval: RetrievalResponse | null = useMemo(() => {
    if (!engine) return null;
    if (queryMode === 'block') {
      return engine.retrieveBySample(targetSampleIndex, metricSetId, retrievalMethod, 8);
    }
    return engine.retrieveByCustomMetrics(customMetrics, metricSetId, retrievalMethod, 8);
  }, [engine, queryMode, targetSampleIndex, customMetrics, metricSetId, retrievalMethod]);

  const allSetsRetrievals = useMemo(() => {
    if (!engine || !compareAllSets) return null;
    return METRIC_SET_ORDER.map((mId) =>
      queryMode === 'block'
        ? engine.retrieveBySample(targetSampleIndex, mId, retrievalMethod, 5)
        : engine.retrieveByCustomMetrics(customMetrics, mId, retrievalMethod, 5)
    );
  }, [engine, compareAllSets, queryMode, targetSampleIndex, customMetrics, retrievalMethod]);

  useEffect(() => {
    if (!activeRetrieval) return;
    const toLoad = [
      inspectedSampleIndex,
      ...(queryMode === 'block' ? [targetSampleIndex] : []),
      ...activeRetrieval.items.map((x) => x.sampleIndex),
    ];
    if (allSetsRetrievals) {
      for (const resp of allSetsRetrievals) {
        for (const item of resp.items) toLoad.push(item.sampleIndex);
      }
    }
    blockStore.ensureBlocks(toLoad).catch(() => {});
  }, [activeRetrieval, allSetsRetrievals, inspectedSampleIndex, targetSampleIndex, queryMode]);

  if (errorMsg) {
    return (
      <div className="min-h-screen flex items-center justify-center studio-canvas-bg text-[#111317] p-6">
        <div className="max-w-md border border-[#111317] p-6 text-center space-y-2">
          <div className="font-bold text-base">Failed to Initialize Dataset</div>
          <div className="text-sm text-[#4E545C]">{errorMsg}</div>
        </div>
      </div>
    );
  }

  if (!engine || !activeRetrieval) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center studio-canvas-bg text-[#111317] gap-3">
        <div className="w-7 h-7 border-2 border-[#111317] border-t-transparent rounded-full animate-spin" />
        <div className="text-xs font-medium tracking-wide text-[#4E545C]">{loadingMsg}</div>
      </div>
    );
  }

  const { meta } = engine;
  const activeSom = meta.somModels[metricSetId];
  const activeFeatureSet = new Set(activeSom.featureIndices);
  const activeCase =
    queryMode === 'block'
      ? meta.benchmarkCases.find((c) => c.sampleIndex === targetSampleIndex)
      : undefined;

  const handleSearchAoi = (e: React.FormEvent) => {
    e.preventDefault();
    const num = parseInt(aoiSearchInput.trim(), 10);
    if (Number.isNaN(num)) return;
    const byAoi = meta.aoiIds.indexOf(num);
    if (byAoi >= 0) {
      selectTargetBlock(byAoi);
      setAoiSearchInput('');
    } else if (num >= 0 && num < meta.numBlocks) {
      selectTargetBlock(num);
      setAoiSearchInput('');
    }
  };

  const inspectedMetrics = engine.getBlockMetrics(inspectedSampleIndex);
  const targetMetrics =
    queryMode === 'block' ? engine.getBlockMetrics(targetSampleIndex) : customMetrics;

  if (activePage === 'frontpage') {
    return (
      <PromotionalFrontpage
        engine={engine}
        onEnterWorkbench={(sampleIdx) => {
          if (typeof sampleIdx === 'number' && sampleIdx >= 0) {
            selectTargetBlock(sampleIdx);
          }
          setActivePage('workbench');
        }}
      />
    );
  }

  return (
    <div className="min-h-screen studio-canvas-bg text-[#111317] flex flex-col">
      {/* Minimalist Swiss Studio Header */}
      <header className="sticky top-0 z-30 backdrop-blur-md bg-[#CFD3D9]/90 border-b border-[#111317]/20 px-5 lg:px-8 py-3">
        <div className="max-w-[1600px] mx-auto flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-4">
            <button
              onClick={() => setActivePage('frontpage')}
              className="inline-flex items-center gap-1.5 px-2.5 py-1 border border-[#111317]/35 hover:bg-[#111317] hover:text-white text-xs font-semibold transition cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Showcase</span>
            </button>
            <span className="w-6 h-[1px] bg-[#111317]/35 hidden sm:inline-block" />
            <h1 className="text-sm sm:text-base font-semibold tracking-tight text-[#111317]">
              SOM Research Workbench — 14,248 NYC 3D City Blocks
            </h1>
            <a
              href="https://doi.org/10.1016/j.scs.2025.106441"
              target="_blank"
              rel="noreferrer"
              className="hidden md:inline-flex items-center gap-1 text-xs text-[#5E646C] hover:text-[#111317]"
            >
              <span>SCS 2025</span>
              <ArrowUpRight className="w-3 h-3" />
            </a>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <div className="inline-flex border border-[#111317]/30">
              {METRIC_SET_ORDER.map((mId) => {
                const sm = meta.somModels[mId];
                const active = metricSetId === mId;
                return (
                  <button
                    key={mId}
                    onClick={() => setMetricSetId(mId)}
                    className={`px-2.5 py-1 text-xs font-medium transition cursor-pointer ${
                      active
                        ? 'bg-[#111317] text-white font-semibold'
                        : 'text-[#3A3F47] hover:text-[#111317]'
                    }`}
                  >
                    {mId} ({sm.featureIndices.length}D)
                  </button>
                );
              })}
            </div>

            <button
              onClick={() => setCompareAllSets((v) => !v)}
              className={`inline-flex items-center gap-1.5 px-3 py-1 text-xs font-medium border transition cursor-pointer ${
                compareAllSets
                  ? 'bg-[#111317] border-[#111317] text-white'
                  : 'border-[#111317]/30 text-[#111317] hover:bg-[#111317] hover:text-white'
              }`}
            >
              <Columns4 className="w-3.5 h-3.5" />
              <span>Compare 4 Sets</span>
            </button>

            <button
              onClick={() => setShowCorrModal(true)}
              className="inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-medium border border-[#111317]/30 text-[#111317] hover:bg-[#111317] hover:text-white transition cursor-pointer"
            >
              <Table2 className="w-3.5 h-3.5" />
              <span>15 UMIs &amp; PCC</span>
            </button>
          </div>
        </div>
      </header>

      {/* Sub-bar: Bi-Directional Input Selector */}
      <div className="bg-[#D5D9DF]/70 border-b border-[#111317]/15 px-5 lg:px-8 py-2.5">
        <div className="max-w-[1600px] mx-auto flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            <div className="inline-flex border border-[#111317]/30 text-xs">
              <button
                onClick={() => setQueryMode('block')}
                className={`inline-flex items-center gap-1.5 px-2.5 py-1 font-medium transition cursor-pointer ${
                  queryMode === 'block'
                    ? 'bg-[#111317] text-white font-semibold'
                    : 'text-[#4E545C] hover:text-[#111317]'
                }`}
              >
                <ArrowRightLeft className="w-3.5 h-3.5" />
                <span>Case Retrieval</span>
              </button>
              <button
                onClick={() => {
                  setIsAutoCarousel(false);
                  if (queryMode !== 'sliders') {
                    setCustomMetrics(engine.getBlockMetrics(targetSampleIndex));
                    setQueryMode('sliders');
                  }
                }}
                className={`inline-flex items-center gap-1.5 px-2.5 py-1 font-medium transition cursor-pointer ${
                  queryMode === 'sliders'
                    ? 'bg-[#111317] text-white font-semibold'
                    : 'text-[#4E545C] hover:text-[#111317]'
                }`}
              >
                <Sliders className="w-3.5 h-3.5" />
                <span>Metric Sliders</span>
              </button>
            </div>

            <div className="flex items-center gap-1 flex-wrap">
              <span className="text-[11px] text-[#5E646C] ml-2 mr-1">Cases:</span>
              {meta.benchmarkCases.map((bc) => {
                const isCurrent =
                  queryMode === 'block' && targetSampleIndex === bc.sampleIndex;
                return (
                  <button
                    key={bc.caseNum}
                    onClick={() => selectTargetBlock(bc.sampleIndex)}
                    title={`${bc.title}\n${bc.desc}`}
                    className={`px-2 py-0.5 text-xs font-medium border transition cursor-pointer ${
                      isCurrent
                        ? 'bg-[#111317] border-[#111317] text-white font-semibold'
                        : 'border-[#111317]/25 text-[#3A3F47] hover:border-[#111317]'
                    }`}
                  >
                    C{bc.caseNum}
                  </button>
                );
              })}
              {!isAutoCarousel ? (
                <button
                  onClick={resumeAutoCarousel}
                  className="ml-1 inline-flex items-center gap-1 px-2 py-0.5 text-[11px] border border-[#111317]/30 text-[#111317] hover:bg-[#111317] hover:text-white transition cursor-pointer"
                >
                  <Play className="w-2.5 h-2.5 fill-current" />
                  <span>Auto 9 Cases</span>
                </button>
              ) : (
                <span className="ml-1 px-2 py-0.5 text-[10px] border border-[#111317]/25 text-[#4E545C]">
                  Auto-cycling 1–9
                </span>
              )}
            </div>
          </div>

          <div className="flex items-center gap-2">
            <form onSubmit={handleSearchAoi} className="relative flex items-center">
              <Search className="w-3.5 h-3.5 text-[#5E646C] absolute left-2.5" />
              <input
                type="text"
                value={aoiSearchInput}
                onChange={(e) => setAoiSearchInput(e.target.value)}
                placeholder="Jump AOI # (0–14503)"
                className="pl-8 pr-2.5 py-1 bg-[#DCE0E5] border border-[#111317]/28 text-xs text-[#111317] placeholder:text-[#6E747C] w-44 focus:outline-none focus:border-[#111317]"
              />
            </form>
            <button
              onClick={() =>
                selectTargetBlock(Math.floor(Math.random() * meta.numBlocks))
              }
              className="inline-flex items-center gap-1 px-2.5 py-1 border border-[#111317]/28 text-xs text-[#111317] hover:bg-[#111317] hover:text-white transition cursor-pointer"
            >
              <Dices className="w-3.5 h-3.5" />
              <span>Random</span>
            </button>
          </div>
        </div>
      </div>

      {/* Main Workbench Content */}
      <main className="max-w-[1600px] w-full mx-auto px-5 lg:px-8 py-5 space-y-5 flex-1">
        {queryMode === 'sliders' && (
          <section className="border border-[#111317]/25 bg-[#D6DAE0]/65 p-4 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="text-xs font-bold uppercase tracking-wider text-[#111317]">
                Metric-to-Form Target Designer (Active SOM: {metricSetId})
              </h2>
              <button
                onClick={() => setCustomMetrics(engine.getBlockMetrics(targetSampleIndex))}
                className="px-2.5 py-1 border border-[#111317]/30 text-xs text-[#111317] hover:bg-[#111317] hover:text-white cursor-pointer"
              >
                Reset to AOI #{meta.aoiIds[targetSampleIndex]}
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-5 gap-3">
              {meta.indicators.map((ind) => {
                const usedInSet = activeFeatureSet.has(ind.index);
                const val = customMetrics[ind.index];
                const minV = ind.p01;
                const maxV = ind.p99;
                const pct = Math.max(0, Math.min(100, ((val - minV) / (maxV - minV)) * 100));
                const step =
                  ind.id === 'BA'
                    ? 500
                    : ind.id === 'NOB'
                      ? 1
                      : ind.p95 > 20
                        ? 0.5
                        : 0.01;
                return (
                  <div
                    key={ind.id}
                    className={`p-2.5 border transition ${
                      usedInSet
                        ? 'bg-[#DCE0E5] border-[#111317]/40'
                        : 'bg-transparent border-[#111317]/15 opacity-55'
                    }`}
                  >
                    <div className="flex items-center justify-between text-xs mb-2">
                      <span className="font-semibold text-[#111317]" title={ind.desc}>
                        {ind.id}
                      </span>
                      <span className="font-mono font-semibold text-[#111317]">
                        {ind.id === 'BA' || ind.id === 'NOB'
                          ? Math.round(val)
                          : val.toFixed(2)}
                        {ind.unit !== '-' && ind.unit !== 'count' ? ` ${ind.unit}` : ''}
                      </span>
                    </div>
                    <div className="relative h-3 flex items-center">
                      <div className="w-full h-[1px] bg-[#111317]/30 relative">
                        <div
                          style={{ left: `calc(${pct}% - 7px)` }}
                          className="absolute -top-[1.5px] w-3.5 h-[3.5px] bg-[#111317]"
                        />
                      </div>
                      <input
                        type="range"
                        min={minV}
                        max={maxV}
                        step={step}
                        value={Math.max(minV, Math.min(maxV, val))}
                        onChange={(e) => {
                          const next = [...customMetrics];
                          next[ind.index] = parseFloat(e.target.value);
                          setCustomMetrics(next);
                          const topRes = engine.retrieveByCustomMetrics(
                            next,
                            metricSetId,
                            retrievalMethod,
                            1
                          );
                          if (topRes.items[0]) {
                            setInspectedSampleIndex(topRes.items[0].sampleIndex);
                          }
                        }}
                        className="absolute inset-0 w-full opacity-0 cursor-pointer"
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </section>
        )}

        <section className="grid grid-cols-1 xl:grid-cols-12 gap-5 items-stretch">
          <div className="xl:col-span-5 flex flex-col gap-3">
            {activeCase && (
              <div className="border border-[#111317]/28 bg-[#DCE0E5]/75 px-3.5 py-2.5 flex items-start justify-between gap-2">
                <div>
                  <div className="text-xs font-bold text-[#111317]">{activeCase.title}</div>
                  <div className="text-[11px] text-[#4E545C] mt-0.5">{activeCase.desc}</div>
                </div>
                {inspectedSampleIndex !== targetSampleIndex && (
                  <button
                    onClick={() => inspectBlock(targetSampleIndex)}
                    className="shrink-0 px-2 py-1 bg-[#111317] text-[11px] text-white cursor-pointer"
                  >
                    View Target 3D
                  </button>
                )}
              </div>
            )}

            <div className="flex-1 min-h-[370px]">
              <Block3DViewer
                sampleIndex={inspectedSampleIndex}
                metrics15d={inspectedMetrics}
                titleBadge={
                  isAutoCarousel && activeCase
                    ? `CASE ${activeCase.caseNum}/9`
                    : queryMode === 'block' && inspectedSampleIndex === targetSampleIndex
                      ? 'TARGET'
                      : 'INSPECTING'
                }
              />
            </div>

            <div className="border border-[#111317]/22 bg-[#D6DAE0]/55 p-3">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-bold text-[#111317]">
                  15 Morphology Metrics — AOI #{meta.aoiIds[inspectedSampleIndex]}
                </span>
                <span className="text-[10px] text-[#4E545C]">
                  Active in {metricSetId}
                </span>
              </div>
              <div className="grid grid-cols-3 sm:grid-cols-5 gap-1.5">
                {meta.indicators.map((ind) => {
                  const val = inspectedMetrics[ind.index];
                  const tVal = targetMetrics[ind.index];
                  const active = activeFeatureSet.has(ind.index);
                  const showDiff = inspectedSampleIndex !== targetSampleIndex || queryMode === 'sliders';
                  return (
                    <div
                      key={ind.id}
                      title={`${ind.name}: ${ind.desc}`}
                      className={`px-2 py-1.5 border text-[11px] ${
                        active
                          ? 'bg-[#111317] border-[#111317] text-white'
                          : 'bg-transparent border-[#111317]/18 text-[#4E545C]'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-semibold">{ind.id}</span>
                      </div>
                      <div className="font-mono font-semibold text-xs mt-0.5">
                        {ind.id === 'BA' || ind.id === 'NOB'
                          ? Math.round(val).toLocaleString()
                          : val.toFixed(2)}
                      </div>
                      {showDiff && (
                        <div className={`text-[9px] font-mono ${active ? 'text-white/70' : 'text-[#6E747C]'}`}>
                          Tgt:{' '}
                          {ind.id === 'BA' || ind.id === 'NOB'
                            ? Math.round(tVal).toLocaleString()
                            : tVal.toFixed(2)}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          <div className="xl:col-span-7">
            <SomGridExplorer
              som={activeSom}
              indicators={meta.indicators}
              aoiIds={meta.aoiIds}
              activeEncoding={activeRetrieval.somEncoding}
              activeBmu={activeRetrieval.bmu}
              topNeurons={activeRetrieval.topNeurons}
              selectedSampleIndex={targetSampleIndex}
              onSelectSample={selectTargetBlock}
              onUserInteract={() => setIsAutoCarousel(false)}
            />
          </div>
        </section>

        <SomEncodingVisualizer
          featureIds={activeSom.featureIds}
          normalizedVector={activeRetrieval.normalizedVector}
          targetEncoding={activeRetrieval.somEncoding}
          targetBmu={activeRetrieval.bmu}
          topNeurons={activeRetrieval.topNeurons}
          topRetrieved={activeRetrieval.items}
          onSelectSample={(sIdx) => inspectBlock(sIdx)}
        />

        <section className="grid grid-cols-1 xl:grid-cols-12 gap-5 items-start">
          <div className="xl:col-span-8 border border-[#111317]/22 bg-[#D6DAE0]/55 p-4 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="text-xs font-bold uppercase tracking-wider text-[#111317]">
                {compareAllSets
                  ? 'Step 4 · Comparative 3D Retrieval Across All 4 Metric Sets (Figs. 10–13)'
                  : `Step 4 · Top Similar 3D City Blocks Retrieved via ${metricSetId}`}
              </h2>

              <div className="inline-flex border border-[#111317]/28 text-[11px]">
                {(
                  [
                    ['somEncoding', 'SOMEncoding'],
                    ['directFeature', 'Direct ED'],
                    ['bmuOnly', 'Same-BMU'],
                  ] as [RetrievalMethod, string][]
                ).map(([m, label]) => (
                  <button
                    key={m}
                    onClick={() => setRetrievalMethod(m)}
                    className={`px-2.5 py-1 font-medium transition cursor-pointer ${
                      retrievalMethod === m
                        ? 'bg-[#111317] text-white font-semibold'
                        : 'text-[#4E545C] hover:text-[#111317]'
                    }`}
                  >
                    {label}
                  </button>
                ))}
              </div>
            </div>

            {!compareAllSets ? (
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {activeRetrieval.items.map((item) => {
                  const m = engine.getBlockMetrics(item.sampleIndex);
                  const isInspected = inspectedSampleIndex === item.sampleIndex;
                  return (
                    <div
                      key={item.sampleIndex}
                      onClick={() => inspectBlock(item.sampleIndex)}
                      className={`border p-2.5 flex flex-col items-center transition cursor-pointer ${
                        isInspected
                          ? 'bg-[#111317] text-white border-[#111317]'
                          : 'bg-[#DCE0E5]/65 text-[#111317] border-[#111317]/22 hover:border-[#111317]'
                      }`}
                    >
                      <div className="w-full flex items-center justify-between text-[10px] font-mono mb-1">
                        <span className="font-bold">#{item.rank}</span>
                        <span className={isInspected ? 'text-white/75' : 'text-[#4E545C]'}>
                          d = {item.distance.toFixed(3)}
                        </span>
                      </div>

                      <BlockIsoPreview
                        sampleIndex={item.sampleIndex}
                        size={124}
                        colorMode="wireframe"
                        darkBg={isInspected}
                      />

                      <div
                        className={`w-full mt-2 pt-2 border-t text-[11px] ${
                          isInspected ? 'border-white/20' : 'border-[#111317]/15'
                        }`}
                      >
                        <div className="flex items-center justify-between font-semibold">
                          <span>AOI #{item.aoiId}</span>
                          <span className="text-[10px] font-mono opacity-75">
                            ({Math.floor(item.bmu / 10)},{item.bmu % 10})
                          </span>
                        </div>
                        <div className="flex items-center justify-between text-[10px] opacity-75 font-mono mt-0.5">
                          <span>FAR {m[2].toFixed(2)}</span>
                          <span>WAH {m[6].toFixed(0)}m</span>
                          <span>{Math.round(m[9])}b</span>
                        </div>
                        <div className="flex items-center gap-1 mt-2">
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              inspectBlock(item.sampleIndex);
                            }}
                            className={`flex-1 inline-flex items-center justify-center gap-1 py-1 text-[10px] border cursor-pointer ${
                              isInspected
                                ? 'border-white/30 hover:bg-white hover:text-[#111317]'
                                : 'border-[#111317]/25 hover:bg-[#111317] hover:text-white'
                            }`}
                          >
                            <Eye className="w-3 h-3" />
                            <span>3D</span>
                          </button>
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              selectTargetBlock(item.sampleIndex);
                            }}
                            className={`flex-1 inline-flex items-center justify-center gap-1 py-1 text-[10px] border cursor-pointer ${
                              isInspected
                                ? 'border-white/30 hover:bg-white hover:text-[#111317]'
                                : 'border-[#111317]/25 hover:bg-[#111317] hover:text-white'
                            }`}
                          >
                            <Target className="w-3 h-3" />
                            <span>Target</span>
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            ) : (
              <div className="space-y-3">
                {allSetsRetrievals?.map((resp) => {
                  const sm = meta.somModels[resp.metricSetId];
                  return (
                    <div
                      key={resp.metricSetId}
                      className="bg-[#DCE0E5]/70 border border-[#111317]/20 p-3"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                        <div className="flex items-center gap-2">
                          <span className="text-xs font-bold text-[#111317]">{sm.id}</span>
                          <span className="text-[11px] font-mono text-[#4E545C]">
                            [{sm.featureIds.join(', ')}]
                          </span>
                        </div>
                        <span className="text-[10px] text-[#5E646C]">{sm.paperSource}</span>
                      </div>

                      <div className="grid grid-cols-2 sm:grid-cols-6 gap-2 items-center">
                        {queryMode === 'block' && (
                          <div
                            onClick={() => inspectBlock(targetSampleIndex)}
                            className="bg-[#111317] text-white p-2 flex flex-col items-center cursor-pointer"
                          >
                            <span className="text-[10px] font-bold mb-0.5">TARGET</span>
                            <BlockIsoPreview
                              sampleIndex={targetSampleIndex}
                              size={84}
                              colorMode="wireframe"
                              darkBg={true}
                            />
                            <span className="text-[10px] font-mono mt-1">
                              AOI #{meta.aoiIds[targetSampleIndex]}
                            </span>
                          </div>
                        )}

                        {resp.items.map((item) => {
                          const isInspected = inspectedSampleIndex === item.sampleIndex;
                          return (
                            <div
                              key={item.sampleIndex}
                              onClick={() => inspectBlock(item.sampleIndex)}
                              className={`border p-2 flex flex-col items-center transition cursor-pointer ${
                                isInspected
                                  ? 'bg-[#111317] text-white border-[#111317]'
                                  : 'bg-transparent text-[#111317] border-[#111317]/25 hover:border-[#111317]'
                              }`}
                            >
                              <span className="text-[10px] font-mono opacity-80 mb-0.5">
                                d: {item.distance.toFixed(3)}
                              </span>
                              <BlockIsoPreview
                                sampleIndex={item.sampleIndex}
                                size={84}
                                colorMode="wireframe"
                                darkBg={isInspected}
                              />
                              <span className="text-[10px] font-mono mt-1">
                                #{item.rank} AOI {item.aoiId}
                              </span>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          <div className="xl:col-span-4">
            <NycSpatialMap
              locations={engine.locations}
              metrics15d={engine.metrics15d}
              bmus={engine.getAllBmus(metricSetId)}
              som={activeSom}
              indicators={meta.indicators}
              aoiIds={meta.aoiIds}
              targetSampleIndex={queryMode === 'block' ? targetSampleIndex : -1}
              retrievedItems={activeRetrieval.items}
              onSelectSample={selectTargetBlock}
            />
          </div>
        </section>
      </main>

      <footer className="border-t border-[#111317]/15 px-5 lg:px-8 py-4 text-xs text-[#4E545C]">
        <div className="max-w-[1600px] mx-auto flex flex-wrap items-center justify-between gap-2">
          <div>
            <span className="text-[#111317] font-semibold">Citation:</span> Cai, C., Li, B., Zhang,
            Q., Wang, X., Biljecki, F., &amp; Herthogs, P. (2025). Bi-directional mapping of
            morphology metrics and 3D city blocks for enhanced characterisation and generation of
            urban form. <em>Sustainable Cities and Society</em>, 129, 106441.
          </div>
          <div className="text-[#5E646C]">
            Future Cities Lab Global · Southeast University · ETH Zürich · NUS
          </div>
        </div>
      </footer>

      <CorrelationMatrixModal
        open={showCorrModal}
        onClose={() => setShowCorrModal(false)}
        indicators={meta.indicators}
        pcc={meta.pearsonCorrelation}
      />
    </div>
  );
};

export default App;
