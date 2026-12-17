import React, { useMemo, useState } from 'react';
import { Grid3X3, LayoutGrid, EyeOff } from 'lucide-react';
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
}

function monochromeRampCss(t: number, alpha = 0.28): string {
  const c = Math.max(0, Math.min(1, t));
  const v = Math.round(235 - c * 150);
  return `rgba(${v}, ${v + 2}, ${v + 5}, ${alpha + c * 0.45})`;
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
}) => {
  const [colorMode, setColorMode] = useState<GridColorMode>('rgb');
  const [cellModelMode, setCellModelMode] = useState<CellModelMode>('1x1');
  const [componentIdx, setComponentIdx] = useState<number>(0);
  const [inspectedNeuron, setInspectedNeuron] = useState<number>(activeBmu);

  const safeCompIdx = componentIdx < som.featureIds.length ? componentIdx : 0;

  const cellBackgrounds = useMemo(() => {
    if (colorMode === 'rgb') {
      return som.rgbColors.map(([r, g, b]) => {
        // Desaturated architectural pastel-slate tone so ink-line 3D blocks stay crisp
        const mr = Math.round(185 + r * 55);
        const mg = Math.round(188 + g * 52);
        const mb = Math.round(192 + b * 52);
        return `rgba(${mr}, ${mg}, ${mb}, 0.72)`;
      });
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
        return monochromeRampCss(sim, 0.22);
      });
    }
    if (colorMode === 'component') {
      const vals = som.weights.map((w) => w[safeCompIdx]);
      const minV = Math.min(...vals);
      const maxV = Math.max(...vals);
      const span = Math.max(maxV - minV, 1e-6);
      return vals.map((v) => monochromeRampCss((v - minV) / span, 0.22));
    }
    const maxCnt = Math.max(...som.neuronCounts, 1);
    return som.neuronCounts.map((cnt) =>
      cnt === 0 ? 'rgba(17, 19, 23, 0.05)' : monochromeRampCss(Math.sqrt(cnt / maxCnt), 0.22)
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
    <div className="border border-[#111317]/22 bg-[#D6DAE0]/55 p-4 flex flex-col gap-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <div className="flex items-center gap-2.5">
            <h2 className="text-sm font-semibold text-[#111317]">
              10×10 SOM Topology — {som.id}
            </h2>
            <span className="px-2 py-0.5 text-[10px] font-mono border border-[#111317]/25 text-[#3A3F47]">
              {100 - unusedCount}/100 active
            </span>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="inline-flex border border-[#111317]/28 text-[11px]">
            {(
              [
                ['rgb', 'Topology'],
                ['activation', 'SOMEncoding'],
                ['component', 'UMI Plane'],
                ['density', 'Density'],
              ] as [GridColorMode, string][]
            ).map(([m, label]) => (
              <button
                key={m}
                onClick={() => setColorMode(m)}
                className={`px-2.5 py-1 font-medium transition cursor-pointer ${
                  colorMode === m
                    ? 'bg-[#111317] text-white font-semibold'
                    : 'text-[#4E545C] hover:text-[#111317]'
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
              className="bg-[#DCE0E5] border border-[#111317]/30 px-2 py-1 text-xs text-[#111317] focus:outline-none"
            >
              {som.featureIds.map((fid, idx) => {
                const meta = indicators[som.featureIndices[idx]];
                return (
                  <option key={fid} value={idx}>
                    {fid} — {meta?.name}
                  </option>
                );
              })}
            </select>
          )}

          <div className="inline-flex border border-[#111317]/28">
            <button
              onClick={() => setCellModelMode('1x1')}
              title="1 Block per Neuron (Paper Fig. 6)"
              className={`p-1.5 transition cursor-pointer ${
                cellModelMode === '1x1' ? 'bg-[#111317] text-white' : 'text-[#4E545C] hover:text-[#111317]'
              }`}
            >
              <Grid3X3 className="w-3.5 h-3.5" />
            </button>
            <button
              onClick={() => setCellModelMode('2x2')}
              title="4 Blocks per Neuron (Paper Fig. 7)"
              className={`p-1.5 transition cursor-pointer ${
                cellModelMode === '2x2' ? 'bg-[#111317] text-white' : 'text-[#4E545C] hover:text-[#111317]'
              }`}
            >
              <LayoutGrid className="w-3.5 h-3.5" />
            </button>
            <button
              onClick={() => setCellModelMode('none')}
              title="Cells Only"
              className={`p-1.5 transition cursor-pointer ${
                cellModelMode === 'none' ? 'bg-[#111317] text-white' : 'text-[#4E545C] hover:text-[#111317]'
              }`}
            >
              <EyeOff className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>

      <div className="w-full aspect-square max-w-[660px] mx-auto grid grid-cols-10 grid-rows-10 gap-[2px] p-1.5 bg-[#C5C9CF] border border-[#111317]/25">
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
              style={{ backgroundColor: isBmu ? '#111317' : cellBackgrounds[k] }}
              title={`Neuron (${Math.floor(k / 10)}, ${k % 10}) | ${count} blocks | d(x̂, w) = ${activeEncoding[k].toFixed(3)}`}
              className={`relative overflow-hidden flex items-center justify-center cursor-pointer transition-transform hover:scale-[1.04] hover:z-20 select-none ${
                isBmu
                  ? 'ring-2 ring-[#111317] z-10'
                  : rankBadge
                    ? 'ring-1 ring-[#111317] z-10'
                    : isInspected
                      ? 'ring-2 ring-[#111317]/70 z-10'
                      : 'border border-[#111317]/15'
              }`}
            >
              {count === 0 ? (
                <span className="text-[9px] font-mono text-[#6E747C]">∅</span>
              ) : cellModelMode === '1x1' && reps.length > 0 ? (
                <BlockIsoPreview
                  sampleIndex={reps[0]}
                  size={56}
                  colorMode="wireframe"
                  darkBg={isBmu}
                />
              ) : cellModelMode === '2x2' && reps.length > 0 ? (
                <div className="grid grid-cols-2 grid-rows-2 w-full h-full place-items-center">
                  {reps.slice(0, 4).map((sIdx) => (
                    <BlockIsoPreview
                      key={sIdx}
                      sampleIndex={sIdx}
                      size={27}
                      colorMode="wireframe"
                      darkBg={isBmu}
                    />
                  ))}
                </div>
              ) : (
                <span
                  className={`text-[10px] font-mono font-semibold ${
                    isBmu ? 'text-white' : 'text-[#111317]'
                  }`}
                >
                  {count}
                </span>
              )}

              {rankBadge && (
                <span
                  className={`absolute top-0.5 left-0.5 px-1 py-0 text-[8px] font-bold leading-tight ${
                    rankBadge === 1
                      ? 'bg-white text-[#111317]'
                      : 'bg-[#111317] text-white'
                  }`}
                >
                  {rankBadge === 1 ? 'BMU' : `#${rankBadge}`}
                </span>
              )}
            </div>
          );
        })}
      </div>

      <div className="border border-[#111317]/20 bg-[#DCE0E5]/65 p-3">
        <div className="flex items-center justify-between mb-2 text-xs">
          <span className="font-semibold text-[#111317]">
            Neuron ({Math.floor(activeNeuron / 10)}, {activeNeuron % 10}) —{' '}
            {som.neuronCounts[activeNeuron]} blocks
          </span>
          <span className="text-[11px] text-[#5E646C]">Click block to set as Target</span>
        </div>

        {activeNeuronSamples.length === 0 ? (
          <div className="text-xs text-[#5E646C] py-3 text-center">
            Unused SOM neuron (0 blocks assigned as BMU).
          </div>
        ) : (
          <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
            {activeNeuronSamples.slice(0, 6).map((sIdx) => {
              const isSelected = sIdx === selectedSampleIndex;
              return (
                <button
                  key={sIdx}
                  onClick={() => onSelectSample(sIdx)}
                  className={`flex flex-col items-center p-1.5 border transition cursor-pointer ${
                    isSelected
                      ? 'bg-[#111317] text-white border-[#111317]'
                      : 'bg-transparent text-[#111317] border-[#111317]/22 hover:border-[#111317]'
                  }`}
                >
                  <BlockIsoPreview
                    sampleIndex={sIdx}
                    size={72}
                    colorMode="wireframe"
                    darkBg={isSelected}
                  />
                  <span className="text-[10px] font-mono mt-1">AOI #{aoiIds[sIdx]}</span>
                </button>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};
