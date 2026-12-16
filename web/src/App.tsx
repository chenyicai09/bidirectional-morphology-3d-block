import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowRightLeft,
  BookOpen,
  Boxes,
  Columns4,
  Dices,
  ExternalLink,
  Languages,
  Search,
  Sliders,
  Table2,
  Target,
  Eye,
  Play,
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

export const App: React.FC = () => {
  const [engine, setEngine] = useState<SomRetrievalEngine | null>(null);
  const [loadingMsg, setLoadingMsg] = useState<string>('Loading NYC 14,248 3D Blocks & SOM Models...');
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const [lang, setLang] = useState<'en' | 'zh'>('en');
  const [metricSetId, setMetricSetId] = useState<MetricSetId>('AllBlockMetric');
  const [queryMode, setQueryMode] = useState<'block' | 'sliders'>('block');
  const [retrievalMethod, setRetrievalMethod] = useState<RetrievalMethod>('somEncoding');
  const [compareAllSets, setCompareAllSets] = useState<boolean>(false);
  const [showCorrModal, setShowCorrModal] = useState<boolean>(false);

  // Default to auto-cycling Paper Benchmark Cases 1–9 until the user selects a specific case/block
  const [isAutoCarousel, setIsAutoCarousel] = useState<boolean>(true);
  const [carouselIdx, setCarouselIdx] = useState<number>(0);
  const [targetSampleIndex, setTargetSampleIndex] = useState<number>(12056);
  const [inspectedSampleIndex, setInspectedSampleIndex] = useState<number>(12056);
  const [customMetrics, setCustomMetrics] = useState<number[]>(new Array(15).fill(0));
  const [aoiSearchInput, setAoiSearchInput] = useState<string>('');

  // Bootstrap metadata, 15D binary metrics, NYC coordinates, and SOM 3D previews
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

  // Auto-cycle through the 9 benchmark cases by default until the user clicks/selects one
  useEffect(() => {
    if (!engine || !isAutoCarousel) return;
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
  }, [engine, isAutoCarousel]);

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

  // Compute primary retrieval for active metric set
  const activeRetrieval: RetrievalResponse | null = useMemo(() => {
    if (!engine) return null;
    if (queryMode === 'block') {
      return engine.retrieveBySample(targetSampleIndex, metricSetId, retrievalMethod, 8);
    }
    return engine.retrieveByCustomMetrics(customMetrics, metricSetId, retrievalMethod, 8);
  }, [engine, queryMode, targetSampleIndex, customMetrics, metricSetId, retrievalMethod]);

  // Compute 4-set comparison retrievals when compareAllSets is enabled (Paper Figs. 10-13)
  const allSetsRetrievals = useMemo(() => {
    if (!engine || !compareAllSets) return null;
    return METRIC_SET_ORDER.map((mId) =>
      queryMode === 'block'
        ? engine.retrieveBySample(targetSampleIndex, mId, retrievalMethod, 5)
        : engine.retrieveByCustomMetrics(customMetrics, mId, retrievalMethod, 5)
    );
  }, [engine, compareAllSets, queryMode, targetSampleIndex, customMetrics, retrievalMethod]);

  // Preload 3D block shards for retrieved items seamlessly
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
      <div className="min-h-screen flex items-center justify-center bg-slate-950 text-rose-400 p-6">
        <div className="max-w-md rounded-xl border border-rose-500/40 bg-rose-950/20 p-6 text-center space-y-2">
          <div className="font-bold text-lg">Failed to Initialize Dataset</div>
          <div className="text-sm text-rose-300">{errorMsg}</div>
        </div>
      </div>
    );
  }

  if (!engine || !activeRetrieval) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-slate-950 text-slate-200 gap-4">
        <div className="w-10 h-10 rounded-full border-2 border-sky-400 border-t-transparent animate-spin" />
        <div className="text-sm font-medium text-slate-300">{loadingMsg}</div>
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

  return (
    <div className="min-h-screen bg-[#060911] text-slate-100 flex flex-col">
      {/* Top Academic Header */}
      <header className="sticky top-0 z-30 backdrop-blur-md bg-slate-950/85 border-b border-slate-800/90 px-4 lg:px-6 py-3">
        <div className="max-w-[1600px] mx-auto flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-sky-500 to-indigo-600 flex items-center justify-center shadow-lg shadow-sky-500/20">
              <Boxes className="w-5 h-5 text-white" />
            </div>
            <div>
              <div className="flex items-center gap-2 flex-wrap">
                <h1 className="text-sm sm:text-base font-bold tracking-tight text-white">
                  {lang === 'en'
                    ? 'Bi-Directional Mapping of Morphology Metrics & 3D City Blocks'
                    : '城市形态指标与三维街区模型的双向映射及 SOM 检索系统'}
                </h1>
                <a
                  href="https://doi.org/10.1016/j.scs.2025.106441"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 px-2 py-0.5 text-[10px] font-medium rounded-full bg-emerald-500/15 text-emerald-300 border border-emerald-500/30 hover:bg-emerald-500/25 transition"
                >
                  <BookOpen className="w-3 h-3" />
                  <span>SCS 2025 Paper</span>
                  <ExternalLink className="w-2.5 h-2.5" />
                </a>
              </div>
              <p className="text-[11px] text-slate-400">
                {lang === 'en'
                  ? 'Interactive SOM Topology Clustering, 100D SOMEncoding & Real-Time 3D Case Retrieval across 14,248 NYC City Blocks'
                  : '基于 14,248 个纽约市三维街区的自组织映射 (SOM) 聚类、100 维上下文重编码与实时三维模型生成式检索'}
              </p>
            </div>
          </div>

          {/* Right Global Actions */}
          <div className="flex flex-wrap items-center gap-2">
            {/* 4 Metric Sets Selector */}
            <div className="inline-flex rounded-xl bg-slate-900 p-1 border border-slate-800">
              {METRIC_SET_ORDER.map((mId) => {
                const sm = meta.somModels[mId];
                const active = metricSetId === mId;
                return (
                  <button
                    key={mId}
                    onClick={() => setMetricSetId(mId)}
                    className={`px-2.5 py-1 rounded-lg text-xs font-medium transition cursor-pointer ${
                      active
                        ? 'bg-sky-500 text-slate-950 font-semibold shadow'
                        : 'text-slate-300 hover:text-white'
                    }`}
                  >
                    {mId}{' '}
                    <span className={active ? 'text-slate-800' : 'text-slate-500'}>
                      ({sm.featureIndices.length}D)
                    </span>
                  </button>
                );
              })}
            </div>

            <button
              onClick={() => setCompareAllSets((v) => !v)}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-medium border transition cursor-pointer ${
                compareAllSets
                  ? 'bg-amber-500/20 border-amber-400/50 text-amber-300'
                  : 'bg-slate-900 border-slate-800 text-slate-300 hover:text-white'
              }`}
            >
              <Columns4 className="w-3.5 h-3.5" />
              <span>
                {lang === 'en' ? 'Compare 4 Sets (Figs. 10–13)' : '4组指标集同屏对比'}
              </span>
            </button>

            <button
              onClick={() => setShowCorrModal(true)}
              className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl text-xs font-medium bg-slate-900 hover:bg-slate-800 border border-slate-800 text-slate-300 hover:text-white transition cursor-pointer"
            >
              <Table2 className="w-3.5 h-3.5 text-sky-400" />
              <span>{lang === 'en' ? '15 UMIs & PCC' : '15项指标与相关性'}</span>
            </button>

            <button
              onClick={() => setLang((l) => (l === 'en' ? 'zh' : 'en'))}
              className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl text-xs font-medium bg-slate-900 hover:bg-slate-800 border border-slate-800 text-slate-200 transition cursor-pointer"
            >
              <Languages className="w-3.5 h-3.5 text-sky-400" />
              <span>{lang === 'en' ? '中文' : 'EN'}</span>
            </button>
          </div>
        </div>
      </header>

      {/* Sub-bar: Bi-Directional Input Selector (Paper Cases 1-9 / Search / Metric-to-Form Sliders) */}
      <div className="bg-slate-900/45 border-b border-slate-800/80 px-4 lg:px-6 py-2.5">
        <div className="max-w-[1600px] mx-auto flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            {/* Mode Switch */}
            <div className="inline-flex rounded-lg bg-slate-950 p-0.5 border border-slate-800 text-xs">
              <button
                onClick={() => setQueryMode('block')}
                className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md font-medium transition cursor-pointer ${
                  queryMode === 'block'
                    ? 'bg-sky-500/20 text-sky-300 border border-sky-500/40'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                <ArrowRightLeft className="w-3.5 h-3.5" />
                <span>
                  {lang === 'en' ? 'Case Retrieval (3D Block → Form)' : '案例双向检索 (选三维街区)'}
                </span>
              </button>
              <button
                onClick={() => {
                  setIsAutoCarousel(false);
                  if (queryMode !== 'sliders') {
                    setCustomMetrics(engine.getBlockMetrics(targetSampleIndex));
                    setQueryMode('sliders');
                  }
                }}
                className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md font-medium transition cursor-pointer ${
                  queryMode === 'sliders'
                    ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                <Sliders className="w-3.5 h-3.5" />
                <span>
                  {lang === 'en'
                    ? 'Metric-to-Form Synthesis (Sliders → Form)'
                    : '指标生形检索 (调节目标指标滑块)'}
                </span>
              </button>
            </div>

            {/* Paper Benchmark Cases 1-9 Quick Pills */}
            <div className="flex items-center gap-1 flex-wrap">
              <span className="text-[11px] text-slate-400 ml-1 mr-0.5">
                {lang === 'en' ? 'Paper Fig. 9 Cases:' : '论文典型案例:'}
              </span>
              {meta.benchmarkCases.map((bc) => {
                const isCurrent =
                  queryMode === 'block' && targetSampleIndex === bc.sampleIndex;
                return (
                  <button
                    key={bc.caseNum}
                    onClick={() => selectTargetBlock(bc.sampleIndex)}
                    title={`${lang === 'en' ? bc.title : bc.titleZh}\n${bc.desc}`}
                    className={`px-2 py-0.5 rounded text-xs font-medium border transition cursor-pointer ${
                      isCurrent
                        ? isAutoCarousel
                          ? 'bg-sky-500/25 border-sky-400 text-sky-200 font-semibold animate-pulse'
                          : 'bg-rose-500/25 border-rose-400 text-rose-200 font-semibold'
                        : 'bg-slate-900 border-slate-800 text-slate-300 hover:border-slate-600'
                    }`}
                  >
                    C{bc.caseNum}
                  </button>
                );
              })}
              {!isAutoCarousel ? (
                <button
                  onClick={resumeAutoCarousel}
                  title={lang === 'en' ? 'Resume 9-Case Auto Showcase' : '恢复 9 个典型案例自动轮流展示'}
                  className="ml-1 inline-flex items-center gap-1 px-2 py-0.5 rounded text-[11px] bg-slate-900 hover:bg-slate-800 border border-slate-700 text-sky-300 transition cursor-pointer"
                >
                  <Play className="w-2.5 h-2.5 fill-current" />
                  <span>{lang === 'en' ? 'Auto 9 Cases' : '轮播9案例'}</span>
                </button>
              ) : (
                <span className="ml-1 px-2 py-0.5 rounded text-[10px] bg-sky-500/15 border border-sky-500/30 text-sky-300">
                  {lang === 'en' ? 'Auto-cycling 1–9 (click any to lock)' : '正在轮播案例 1–9（点选任意锁定）'}
                </span>
              )}
            </div>
          </div>

          {/* Search AOI / Random Block */}
          <div className="flex items-center gap-2">
            <form onSubmit={handleSearchAoi} className="relative flex items-center">
              <Search className="w-3.5 h-3.5 text-slate-500 absolute left-2.5" />
              <input
                type="text"
                value={aoiSearchInput}
                onChange={(e) => setAoiSearchInput(e.target.value)}
                placeholder={lang === 'en' ? 'Jump AOI # (0–14503)' : '搜索街区 AOI 编号'}
                className="pl-8 pr-2.5 py-1 rounded-lg bg-slate-950 border border-slate-800 text-xs text-slate-200 placeholder:text-slate-500 w-44 focus:outline-none focus:border-sky-500"
              />
            </form>
            <button
              onClick={() =>
                selectTargetBlock(Math.floor(Math.random() * meta.numBlocks))
              }
              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-slate-900 hover:bg-slate-800 border border-slate-800 text-xs text-slate-300 hover:text-white transition cursor-pointer"
              title={lang === 'en' ? 'Pick a Random NYC Block' : '随机抽取一个纽约街区'}
            >
              <Dices className="w-3.5 h-3.5 text-sky-400" />
              <span>{lang === 'en' ? 'Random' : '随机街区'}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Main Content Container */}
      <main className="max-w-[1600px] w-full mx-auto px-4 lg:px-6 py-5 space-y-5 flex-1">
        {/* Optional Metric-to-Form Sliders Drawer when queryMode === 'sliders' */}
        {queryMode === 'sliders' && (
          <section className="rounded-xl border border-emerald-500/30 bg-emerald-950/10 p-4 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h2 className="text-xs font-semibold uppercase tracking-wider text-emerald-300">
                  {lang === 'en'
                    ? `Interactive Metric-to-Form Target Designer (Active SOM: ${metricSetId})`
                    : `交互式“指标 → 三维形态”目标参数设计器 (当前激活 SOM: ${metricSetId})`}
                </h2>
                <p className="text-xs text-slate-400">
                  {lang === 'en'
                    ? 'Adjust target morphology metrics below. Highlighted sliders feed into the active SOM model to retrieve matching real-world 3D urban forms in real time.'
                    : '拖动下方城市形态指标滑块，高亮项将实时输入当前激活的 SOM 网络并生成 100 维上下文编码，毫秒级检索最匹配的三维城市街区。'}
                </p>
              </div>
              <button
                onClick={() => setCustomMetrics(engine.getBlockMetrics(targetSampleIndex))}
                className="px-2.5 py-1 rounded-lg bg-slate-900 hover:bg-slate-800 border border-slate-700 text-xs text-slate-300 cursor-pointer"
              >
                {lang === 'en'
                  ? `Reset to AOI #${meta.aoiIds[targetSampleIndex]}`
                  : `重置为街区 #${meta.aoiIds[targetSampleIndex]} 参数`}
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-5 gap-2.5">
              {meta.indicators.map((ind) => {
                const usedInSet = activeFeatureSet.has(ind.index);
                const val = customMetrics[ind.index];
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
                    className={`p-2.5 rounded-lg border transition ${
                      usedInSet
                        ? 'bg-slate-900/90 border-emerald-500/45 shadow-sm'
                        : 'bg-slate-950/50 border-slate-800/60 opacity-55'
                    }`}
                  >
                    <div className="flex items-center justify-between text-xs mb-1">
                      <span className="font-semibold text-slate-200" title={ind.desc}>
                        {ind.id}{' '}
                        <span className="text-[10px] font-normal text-slate-400">
                          {lang === 'en' ? '' : ind.nameZh}
                        </span>
                      </span>
                      <span className="font-mono text-emerald-300 font-semibold">
                        {ind.id === 'BA' || ind.id === 'NOB'
                          ? Math.round(val)
                          : val.toFixed(2)}
                        {ind.unit !== '-' && ind.unit !== 'count' ? ` ${ind.unit}` : ''}
                      </span>
                    </div>
                    <input
                      type="range"
                      min={ind.p01}
                      max={ind.p99}
                      step={step}
                      value={Math.max(ind.p01, Math.min(ind.p99, val))}
                      onChange={(e) => {
                        const next = [...customMetrics];
                        next[ind.index] = parseFloat(e.target.value);
                        setCustomMetrics(next);
                        // Automatically preview #1 matched block in 3D Studio!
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
                      className="w-full accent-emerald-400 cursor-pointer h-1.5 bg-slate-800 rounded-lg"
                    />
                  </div>
                );
              })}
            </div>
          </section>
        )}

        {/* Top Split: Left Interactive 3D Studio & Metrics | Right 10x10 SOM Topology Explorer */}
        <section className="grid grid-cols-1 xl:grid-cols-12 gap-5 items-stretch">
          {/* Left 5 Cols: Active 3D Studio + 15 UMI Readout */}
          <div className="xl:col-span-5 flex flex-col gap-3">
            {/* Benchmark Prototype Banner if active */}
            {activeCase && (
              <div className="rounded-xl border border-rose-500/30 bg-rose-500/10 px-3.5 py-2.5 flex items-start justify-between gap-2">
                <div>
                  <div className="text-xs font-semibold text-rose-200">
                    {lang === 'en' ? activeCase.title : activeCase.titleZh}
                  </div>
                  <div className="text-[11px] text-slate-300 mt-0.5">{activeCase.desc}</div>
                </div>
                {inspectedSampleIndex !== targetSampleIndex && (
                  <button
                    onClick={() => inspectBlock(targetSampleIndex)}
                    className="shrink-0 px-2 py-1 rounded bg-rose-500/25 border border-rose-400/50 text-[11px] text-rose-200 hover:bg-rose-500/40 cursor-pointer"
                  >
                    {lang === 'en' ? 'View Target 3D' : '查看目标3D'}
                  </button>
                )}
              </div>
            )}

            <div className="flex-1 min-h-[370px]">
              <Block3DViewer
                sampleIndex={inspectedSampleIndex}
                metrics15d={inspectedMetrics}
                lang={lang}
                titleBadge={
                  isAutoCarousel && activeCase
                    ? lang === 'en'
                      ? `AUTO SHOWCASE · CASE ${activeCase.caseNum}/9`
                      : `9案例轮流展示 · 案例 ${activeCase.caseNum}/9`
                    : queryMode === 'block' && inspectedSampleIndex === targetSampleIndex
                      ? lang === 'en'
                        ? 'TARGET BLOCK'
                        : '当前检索目标'
                      : lang === 'en'
                        ? 'INSPECTING RETRIEVED'
                        : '检视检索结果'
                }
              />
            </div>

            {/* 15 Morphological Indicators Compact Card */}
            <div className="rounded-xl border border-slate-800 bg-slate-900/60 p-3">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-semibold text-slate-200">
                  {lang === 'en'
                    ? `15 Morphology Metrics — AOI #${meta.aoiIds[inspectedSampleIndex]}`
                    : `15 项三维城市形态指标 — 街区 AOI #${meta.aoiIds[inspectedSampleIndex]}`}
                </span>
                <span className="text-[10px] text-sky-400">
                  {lang === 'en'
                    ? `Highlighted = active in ${metricSetId}`
                    : `蓝色高亮 = 参与当前 ${metricSetId} 编码`}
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
                      title={`${ind.name} (${ind.nameZh}): ${ind.desc}`}
                      className={`px-2 py-1.5 rounded-lg border text-[11px] ${
                        active
                          ? 'bg-sky-500/10 border-sky-500/35 text-slate-100'
                          : 'bg-slate-950/60 border-slate-800/80 text-slate-400'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span className={`font-semibold ${active ? 'text-sky-300' : 'text-slate-400'}`}>
                          {ind.id}
                        </span>
                        <span className="text-[9px] text-slate-500">{ind.category.slice(0, 5)}</span>
                      </div>
                      <div className="font-mono font-semibold text-xs mt-0.5">
                        {ind.id === 'BA' || ind.id === 'NOB'
                          ? Math.round(val).toLocaleString()
                          : val.toFixed(2)}
                      </div>
                      {showDiff && (
                        <div className="text-[9px] font-mono text-slate-500">
                          {lang === 'en' ? 'Tgt:' : '目标:'}{' '}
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

          {/* Right 7 Cols: 10x10 SOM Topology Grid Explorer */}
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
              lang={lang}
            />
          </div>
        </section>

        {/* Middle Section: Step 3 Context-Based SOMEncoding Visualizer (Paper Fig. 8) */}
        <SomEncodingVisualizer
          featureIds={activeSom.featureIds}
          normalizedVector={activeRetrieval.normalizedVector}
          targetEncoding={activeRetrieval.somEncoding}
          targetBmu={activeRetrieval.bmu}
          topNeurons={activeRetrieval.topNeurons}
          topRetrieved={activeRetrieval.items}
          onSelectSample={(sIdx) => inspectBlock(sIdx)}
          lang={lang}
        />

        {/* Bottom Split: Left Retrieved 3D Urban Forms Gallery | Right NYC Spatial Map */}
        <section className="grid grid-cols-1 xl:grid-cols-12 gap-5 items-start">
          {/* Left 8 Cols: Retrieved 3D Models (Single Set OR 4-Metric-Set Comparison Figs. 10-13) */}
          <div className="xl:col-span-8 rounded-xl border border-slate-800 bg-slate-900/60 p-4 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h2 className="text-sm font-semibold text-white">
                  {compareAllSets
                    ? lang === 'en'
                      ? 'Step 4: Comparative 3D Retrieval Across All 4 Morphology Metric Sets (Paper Figs. 10–13)'
                      : '步骤 4：四组城市形态指标集的三维街区检索对比评估 (对应论文 Figs. 10–13)'
                    : lang === 'en'
                      ? `Step 4: Top Similar 3D City Blocks Retrieved via ${metricSetId}`
                      : `步骤 4：基于 ${metricSetId} 检索生成的相似三维城市街区模型`}
                </h2>
                <p className="text-xs text-slate-400 mt-0.5">
                  {lang === 'en'
                    ? 'Ranked by Euclidean distance in 100D SOMEncoding space (smaller distance = higher morphological similarity).'
                    : '按 100 维 SOMEncoding 向量的欧氏距离升序排列（距离越小代表三维空间形态越相似，同时保持真实街区多样性）。'}
                </p>
              </div>

              {/* Retrieval Distance Method Switcher */}
              <div className="inline-flex rounded-lg bg-slate-950 p-0.5 border border-slate-800 text-[11px]">
                {(
                  [
                    ['somEncoding', lang === 'en' ? 'SOMEncoding (Proposed)' : 'SOM重编码距离 (本文方法)'],
                    ['directFeature', lang === 'en' ? 'Direct Feature ED' : '原始特征欧氏距离'],
                    ['bmuOnly', lang === 'en' ? 'Same-BMU Only' : '仅同 BMU 检索'],
                  ] as [RetrievalMethod, string][]
                ).map(([m, label]) => (
                  <button
                    key={m}
                    onClick={() => setRetrievalMethod(m)}
                    className={`px-2.5 py-1 rounded-md font-medium transition cursor-pointer ${
                      retrievalMethod === m
                        ? 'bg-sky-500/25 text-sky-300 border border-sky-500/40'
                        : 'text-slate-400 hover:text-white'
                    }`}
                  >
                    {label}
                  </button>
                ))}
              </div>
            </div>

            {!compareAllSets ? (
              /* Single Metric Set Top-8 3D Cards Grid */
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {activeRetrieval.items.map((item) => {
                  const m = engine.getBlockMetrics(item.sampleIndex);
                  const isInspected = inspectedSampleIndex === item.sampleIndex;
                  return (
                    <div
                      key={item.sampleIndex}
                      onClick={() => inspectBlock(item.sampleIndex)}
                      className={`group rounded-xl border p-2.5 flex flex-col items-center transition cursor-pointer ${
                        isInspected
                          ? 'bg-sky-500/15 border-sky-400 shadow-lg shadow-sky-500/10'
                          : 'bg-slate-950/70 border-slate-800 hover:border-slate-600'
                      }`}
                    >
                      <div className="w-full flex items-center justify-between text-[10px] mb-1">
                        <span className="px-1.5 py-0.5 rounded bg-sky-500/20 text-sky-300 font-bold font-mono">
                          #{item.rank}
                        </span>
                        <span className="font-mono text-emerald-300">
                          d = {item.distance.toFixed(3)}
                        </span>
                      </div>

                      <BlockIsoPreview
                        sampleIndex={item.sampleIndex}
                        size={128}
                        colorMode="height"
                        darkBg={true}
                      />

                      <div className="w-full mt-2 pt-2 border-t border-slate-800/80 text-[11px]">
                        <div className="flex items-center justify-between font-medium text-slate-200">
                          <span>AOI #{item.aoiId}</span>
                          <span className="text-[10px] font-mono text-slate-400">
                            BMU ({Math.floor(item.bmu / 10)},{item.bmu % 10})
                          </span>
                        </div>
                        <div className="flex items-center justify-between text-[10px] text-slate-400 font-mono mt-0.5">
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
                            className="flex-1 inline-flex items-center justify-center gap-1 py-1 rounded bg-slate-800 hover:bg-slate-700 text-[10px] text-slate-200 cursor-pointer"
                          >
                            <Eye className="w-3 h-3" />
                            <span>3D</span>
                          </button>
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              selectTargetBlock(item.sampleIndex);
                            }}
                            className="flex-1 inline-flex items-center justify-center gap-1 py-1 rounded bg-slate-800 hover:bg-rose-500/30 text-[10px] text-slate-300 hover:text-rose-200 cursor-pointer"
                          >
                            <Target className="w-3 h-3" />
                            <span>{lang === 'en' ? 'Target' : '设为目标'}</span>
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            ) : (
              /* 4-Metric-Set Side-by-Side Comparison View (Reproducing Paper Figs. 10, 11, 12, 13!) */
              <div className="space-y-3">
                {allSetsRetrievals?.map((resp) => {
                  const sm = meta.somModels[resp.metricSetId];
                  return (
                    <div
                      key={resp.metricSetId}
                      className="rounded-xl bg-slate-950/75 border border-slate-800 p-3"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                        <div className="flex items-center gap-2">
                          <span className="text-xs font-bold text-sky-300">{sm.id}</span>
                          <span className="text-[11px] font-mono text-slate-400">
                            [{sm.featureIds.join(', ')}]
                          </span>
                        </div>
                        <span className="text-[10px] text-slate-500">{sm.paperSource}</span>
                      </div>

                      <div className="grid grid-cols-2 sm:grid-cols-6 gap-2 items-center">
                        {/* Column 0: Target Reference */}
                        {queryMode === 'block' && (
                          <div
                            onClick={() => inspectBlock(targetSampleIndex)}
                            className="rounded-lg bg-rose-500/10 border border-rose-500/40 p-2 flex flex-col items-center cursor-pointer"
                          >
                            <span className="text-[10px] font-bold text-rose-300 mb-0.5">
                              TARGET
                            </span>
                            <BlockIsoPreview
                              sampleIndex={targetSampleIndex}
                              size={88}
                              colorMode="studio"
                              darkBg={true}
                            />
                            <span className="text-[10px] font-mono text-rose-200 mt-1">
                              AOI #{meta.aoiIds[targetSampleIndex]}
                            </span>
                          </div>
                        )}

                        {/* Top-5 Retrieved Blocks */}
                        {resp.items.map((item) => {
                          const isInspected = inspectedSampleIndex === item.sampleIndex;
                          return (
                            <div
                              key={item.sampleIndex}
                              onClick={() => inspectBlock(item.sampleIndex)}
                              className={`rounded-lg border p-2 flex flex-col items-center transition cursor-pointer ${
                                isInspected
                                  ? 'bg-sky-500/15 border-sky-400'
                                  : 'bg-slate-900/70 border-slate-800 hover:border-slate-600'
                              }`}
                            >
                              <span className="text-[10px] font-mono text-emerald-300 mb-0.5">
                                d: {item.distance.toFixed(3)}
                              </span>
                              <BlockIsoPreview
                                sampleIndex={item.sampleIndex}
                                size={88}
                                colorMode="studio"
                                darkBg={true}
                              />
                              <span className="text-[10px] font-mono text-slate-300 mt-1">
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

          {/* Right 4 Cols: NYC 14,248-Block Spatial Distribution Map */}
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
              lang={lang}
            />
          </div>
        </section>
      </main>

      {/* Academic Citation Footer */}
      <footer className="border-t border-slate-800/80 bg-slate-950/90 px-4 lg:px-6 py-4 text-xs text-slate-400">
        <div className="max-w-[1600px] mx-auto flex flex-wrap items-center justify-between gap-2">
          <div>
            <span className="text-slate-300 font-medium">Citation:</span> Cai, C., Li, B., Zhang,
            Q., Wang, X., Biljecki, F., &amp; Herthogs, P. (2025). Bi-directional mapping of
            morphology metrics and 3D city blocks for enhanced characterisation and generation of
            urban form. <em>Sustainable Cities and Society</em>, 129, 106441.
          </div>
          <div className="text-slate-500">
            Future Cities Lab Global (Singapore-ETH Centre) · Southeast University · ETH Zürich · NUS
          </div>
        </div>
      </footer>

      {/* 15x15 Pearson Correlation & Table 1 Modal */}
      <CorrelationMatrixModal
        open={showCorrModal}
        onClose={() => setShowCorrModal(false)}
        indicators={meta.indicators}
        pcc={meta.pearsonCorrelation}
        lang={lang}
      />
    </div>
  );
};

export default App;
