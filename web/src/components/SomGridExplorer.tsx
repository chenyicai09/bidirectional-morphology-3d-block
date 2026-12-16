import React, { useMemo, useState } from 'react';
import { Grid3X3, LayoutGrid, EyeOff, Sparkles } from 'lucide-react';
import type { IndicatorMeta, SomModelData } from '../types';
import { BlockIsoPreview } from './BlockIsoPreview';

type GridColorMode = 'rgb' | 'activation' | 'component' | 'density';
type CellModelMode = '1x1' | '2x2' | 'none';

interface SomGridExplorerProps {
  som: SomModelData;
  indicators: IndicatorMeta[];
  aoiIds: number[];
  activeEncoding: Float32Array;
  activeBmu: number;
  topNeurons: { neuron: number; dist: number }[];
  selectedSampleIndex: number;
  onSelectSample: (sampleIndex: number) => void;
  onUserInteract?: () => void;
  lang: 'en' | 'zh';
}

function viridisCss(t: number, alpha = 0.85): string {
  // Smooth Viridis-inspired scientific colormap
  const c = Math.max(0, Math.min(1, t));
  let r: number, g: number, b: number;
  if (c < 0.5) {
    const u = c * 2;
    r = 68 + u * (33 - 68);
    g = 1 + u * (145 - 1);
    b = 84 + u * (140 - 84);
  } else {
    const u = (c - 0.5) * 2;
    r = 33 + u * (253 - 33);
    g = 145 + u * (231 - 145);
    b = 140 + u * (37 - 140);
  }
  return `rgba(${Math.round(r)}, ${Math.round(g)}, ${Math.round(b)}, ${alpha})`;
}

export const SomGridExplorer: React.FC<SomGridExplorerProps> = ({
  som,
  indicators,
  aoiIds,
  activeEncoding,
  activeBmu,
  topNeurons,
  selectedSampleIndex,
  onSelectSample,
  onUserInteract,
  lang,
}) => {
  const [colorMode, setColorMode] = useState<GridColorMode>('rgb');
  const [cellModelMode, setCellModelMode] = useState<CellModelMode>('1x1');
  const [componentIdx, setComponentIdx] = useState<number>(0);
  const [inspectedNeuron, setInspectedNeuron] = useState<number>(activeBmu);

  const safeCompIdx = componentIdx < som.featureIds.length ? componentIdx : 0;

  const cellBackgrounds = useMemo(() => {
    if (colorMode === 'rgb') {
      return som.rgbColors.map(
        ([r, g, b]) =>
          `rgba(${Math.round(r * 255)}, ${Math.round(g * 255)}, ${Math.round(b * 255)}, 0.82)`
      );
    }
    if (colorMode === 'activation') {
      let minD = Infinity,
        maxD = -Infinity;
      for (let k = 0; k < 100; k++) {
        if (activeEncoding[k] < minD) minD = activeEncoding[k];
        if (activeEncoding[k] > maxD) maxD = activeEncoding[k];
      }
      const span = Math.max(maxD - minD, 1e-6);
      return Array.from({ length: 100 }, (_, k) => {
        const sim = Math.pow(1 - (activeEncoding[k] - minD) / span, 2.6);
        const r = Math.round(14 + sim * 56);
        const g = Math.round(20 + sim * 189);
        const b = Math.round(35 + sim * 220);
        return `rgba(${r}, ${g}, ${b}, 0.92)`;
      });
    }
    if (colorMode === 'component') {
      const vals = som.weights.map((w) => w[safeCompIdx]);
      const minV = Math.min(...vals);
      const maxV = Math.max(...vals);
      const span = Math.max(maxV - minV, 1e-6);
      return vals.map((v) => viridisCss((v - minV) / span, 0.82));
    }
    // density
    const maxCnt = Math.max(...som.neuronCounts, 1);
    return som.neuronCounts.map((cnt) =>
      cnt === 0 ? 'rgba(15, 23, 42, 0.95)' : viridisCss(Math.sqrt(cnt / maxCnt), 0.8)
    );
  }, [colorMode, som, activeEncoding, safeCompIdx]);

  const top3Set = useMemo(() => {
    const m = new Map<number, number>();
    topNeurons.slice(0, 3).forEach((n, idx) => m.set(n.neuron, idx + 1));
    return m;
  }, [topNeurons]);

  const activeNeuron = inspectedNeuron >= 0 && inspectedNeuron < 100 ? inspectedNeuron : activeBmu;
  const activeNeuronSamples = som.neuronTopSamples[activeNeuron] || [];
  const unusedCount = som.neuronCounts.filter((c) => c === 0).length;

  return (
    <div className="rounded-xl border border-slate-800 bg-slate-900/60 p-4 flex flex-col gap-3">
      {/* Header & Controls */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <div className="flex items-center gap-2">
            <h2 className="text-sm font-semibold text-white">
              {lang === 'en'
                ? `10×10 SOM Topology Map — ${som.id}`
                : `10×10 SOM 自组织映射拓扑空间 — ${som.id}`}
            </h2>
            <span className="px-2 py-0.5 text-[10px] font-mono rounded-full bg-slate-800 text-slate-300 border border-slate-700">
              {100 - unusedCount}/100 {lang === 'en' ? 'active neurons' : '激活神经元'}
            </span>
          </div>
          <p className="text-xs text-slate-400 mt-0.5">
            {lang === 'en'
              ? 'Click any neuron to inspect its clustered 3D NYC blocks. Glowing rings indicate Target BMU (#1–#3).'
              : '点击任意神经元可检视落入该聚类的纽约 3D 街区；高亮边框标示当前目标的最近邻神经元 (#1–#3)。'}
          </p>
        </div>

        {/* Display toggles */}
        <div className="flex flex-wrap items-center gap-2">
          <div className="inline-flex rounded-lg bg-slate-950 p-0.5 border border-slate-800 text-[11px]">
            {(
              [
                ['rgb', lang === 'en' ? 'Weight RGB (Fig.6)' : '权重色彩 (Fig.6)'],
                ['activation', lang === 'en' ? 'SOMEncoding' : '激活距离'],
                ['component', lang === 'en' ? 'UMI Plane' : '单指标热力'],
                ['density', lang === 'en' ? 'Density' : '样本数'],
              ] as [GridColorMode, string][]
            ).map(([m, label]) => (
              <button
                key={m}
                onClick={() => setColorMode(m)}
                className={`px-2 py-1 rounded-md font-medium transition cursor-pointer ${
                  colorMode === m
                    ? 'bg-sky-500/25 text-sky-300 border border-sky-500/40'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                {label}
              </button>
            ))}
          </div>

          {colorMode === 'component' && (
            <select
              value={safeCompIdx}
              onChange={(e) => setComponentIdx(Number(e.target.value))}
              className="bg-slate-950 border border-slate-700 rounded-lg px-2 py-1 text-xs text-sky-300 focus:outline-none focus:border-sky-500"
            >
              {som.featureIds.map((fid, idx) => {
                const meta = indicators[som.featureIndices[idx]];
                return (
                  <option key={fid} value={idx}>
                    {fid} — {lang === 'en' ? meta?.name : meta?.nameZh}
                  </option>
                );
              })}
            </select>
          )}

          <div className="inline-flex rounded-lg bg-slate-950 p-0.5 border border-slate-800">
            <button
              onClick={() => setCellModelMode('1x1')}
              title={lang === 'en' ? '1 Block per Neuron (Paper Fig. 6)' : '每格1个3D模型 (Fig. 6)'}
              className={`p-1.5 rounded-md transition cursor-pointer ${
                cellModelMode === '1x1' ? 'bg-slate-800 text-sky-300' : 'text-slate-400 hover:text-white'
              }`}
            >
              <Grid3X3 className="w-3.5 h-3.5" />
            </button>
            <button
              onClick={() => setCellModelMode('2x2')}
              title={lang === 'en' ? '4 Blocks per Neuron (Paper Fig. 7)' : '每格4个3D模型 (Fig. 7)'}
              className={`p-1.5 rounded-md transition cursor-pointer ${
                cellModelMode === '2x2' ? 'bg-slate-800 text-sky-300' : 'text-slate-400 hover:text-white'
              }`}
            >
              <LayoutGrid className="w-3.5 h-3.5" />
            </button>
            <button
              onClick={() => setCellModelMode('none')}
              title={lang === 'en' ? 'Color Cells Only' : '仅显示色彩网格'}
              className={`p-1.5 rounded-md transition cursor-pointer ${
                cellModelMode === 'none' ? 'bg-slate-800 text-sky-300' : 'text-slate-400 hover:text-white'
              }`}
            >
              <EyeOff className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>

      {/* 10x10 SOM Matrix */}
      <div className="w-full aspect-square max-w-[680px] mx-auto grid grid-cols-10 grid-rows-10 gap-1 p-1.5 rounded-xl bg-slate-950 border border-slate-800 shadow-inner">
        {Array.from({ length: 100 }, (_, k) => {
          const count = som.neuronCounts[k];
          const reps = som.neuronTopSamples[k];
          const rankBadge = top3Set.get(k);
          const isBmu = k === activeBmu;
          const isInspected = k === activeNeuron;

          return (
            <div
              key={k}
              onClick={() => {
                setInspectedNeuron(k);
                onUserInteract?.();
              }}
              style={{ backgroundColor: cellBackgrounds[k] }}
              title={`Neuron (${Math.floor(k / 10)}, ${k % 10}) | ${count} blocks | d(x̂, w) = ${activeEncoding[k].toFixed(3)}`}
              className={`relative rounded overflow-hidden flex items-center justify-center cursor-pointer transition-transform hover:scale-[1.05] hover:z-20 select-none ${
                isBmu
                  ? 'ring-2 ring-rose-400 shadow-[0_0_14px_rgba(251,113,133,0.75)] z-10'
                  : rankBadge
                    ? 'ring-1 ring-sky-300/90 z-10'
                    : isInspected
                      ? 'ring-2 ring-amber-300 z-10'
                      : 'border border-white/10'
              }`}
            >
              {count === 0 ? (
                <span className="text-[9px] font-mono text-slate-600">∅</span>
              ) : cellModelMode === '1x1' && reps.length > 0 ? (
                <BlockIsoPreview sampleIndex={reps[0]} size={56} colorMode="studio" darkBg={true} />
              ) : cellModelMode === '2x2' && reps.length > 0 ? (
                <div className="grid grid-cols-2 grid-rows-2 w-full h-full place-items-center">
                  {reps.slice(0, 4).map((sIdx) => (
                    <BlockIsoPreview
                      key={sIdx}
                      sampleIndex={sIdx}
                      size={27}
                      colorMode="studio"
                      darkBg={true}
                    />
                  ))}
                </div>
              ) : (
                <span className="text-[10px] font-mono font-semibold text-white drop-shadow">
                  {count}
                </span>
              )}

              {/* Rank badge for Target BMU #1 / #2 / #3 */}
              {rankBadge && (
                <span
                  className={`absolute top-0.5 left-0.5 px-1 py-0 text-[8px] font-bold rounded leading-tight shadow ${
                    rankBadge === 1
                      ? 'bg-rose-500 text-white'
                      : 'bg-sky-500/90 text-slate-950'
                  }`}
                >
                  {rankBadge === 1 ? 'BMU' : `#${rankBadge}`}
                </span>
              )}
            </div>
          );
        })}
      </div>

      {/* Inspected Neuron Strip */}
      <div className="rounded-lg bg-slate-950/80 border border-slate-800 p-3">
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center gap-2 text-xs">
            <Sparkles className="w-3.5 h-3.5 text-amber-400" />
            <span className="font-semibold text-slate-200">
              {lang === 'en'
                ? `Neuron (${Math.floor(activeNeuron / 10)}, ${activeNeuron % 10}) Cluster Representatives`
                : `神经元 (${Math.floor(activeNeuron / 10)}, ${activeNeuron % 10}) 聚类代表三维街区`}
            </span>
            <span className="text-slate-400">
              ({som.neuronCounts[activeNeuron]} {lang === 'en' ? 'blocks in BMU' : '个街区落入此单元'})
            </span>
          </div>
          <span className="text-[11px] text-slate-500">
            {lang === 'en' ? 'Click a block to set as Target' : '点击任意街区设为检索目标'}
          </span>
        </div>

        {activeNeuronSamples.length === 0 ? (
          <div className="text-xs text-slate-500 py-4 text-center">
            {lang === 'en'
              ? 'Unused SOM neuron (0 blocks assigned as BMU — see Paper Fig. A.15 discussion).'
              : '空白神经元（训练后无样本将此单元作为 BMU —— 详见论文 Fig. A.15 分析）。'}
          </div>
        ) : (
          <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
            {activeNeuronSamples.slice(0, 6).map((sIdx) => {
              const isSelected = sIdx === selectedSampleIndex;
              return (
                <button
                  key={sIdx}
                  onClick={() => onSelectSample(sIdx)}
                  className={`flex flex-col items-center p-1.5 rounded-lg border transition cursor-pointer ${
                    isSelected
                      ? 'bg-sky-500/15 border-sky-400'
                      : 'bg-slate-900/70 border-slate-800 hover:border-slate-600'
                  }`}
                >
                  <BlockIsoPreview sampleIndex={sIdx} size={74} colorMode="height" darkBg={true} />
                  <span className="text-[10px] font-mono text-slate-300 mt-1">
                    AOI #{aoiIds[sIdx]}
                  </span>
                </button>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};
