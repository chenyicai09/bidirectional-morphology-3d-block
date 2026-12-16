import React from 'react';
import type { RetrievalItem } from '../types';

interface SomEncodingMatrixProps {
  encoding: Float32Array;
  size?: number;
  highlightBmu?: number;
  label?: string;
  sublabel?: string;
  onClick?: () => void;
}

export const SomEncodingMatrix: React.FC<SomEncodingMatrixProps> = ({
  encoding,
  size = 96,
  highlightBmu,
  label,
  sublabel,
  onClick,
}) => {
  let minD = Infinity;
  let maxD = -Infinity;
  for (let i = 0; i < 100; i++) {
    const v = encoding[i];
    if (v < minD) minD = v;
    if (v > maxD) maxD = v;
  }
  const span = Math.max(maxD - minD, 1e-6);

  return (
    <div
      onClick={onClick}
      className={`inline-flex flex-col items-center gap-1 ${
        onClick ? 'cursor-pointer group' : ''
      }`}
    >
      <div
        style={{ width: size, height: size }}
        className="grid grid-cols-10 grid-rows-10 rounded-md overflow-hidden border border-slate-700 group-hover:border-sky-400 transition shadow-inner bg-black"
      >
        {Array.from({ length: 100 }, (_, k) => {
          // Paper Fig. 8 convention: closer to SOM neuron -> lighter grayscale value!
          const t = 1 - (encoding[k] - minD) / span;
          // Non-linear gamma boost to match Fig. 8 crisp contrast around closest neurons
          const intensity = Math.pow(Math.max(0, Math.min(1, t)), 3.2);
          const g = Math.round(intensity * 255);
          const isBmu = highlightBmu === k;
          return (
            <div
              key={k}
              title={`Neuron (${Math.floor(k / 10)}, ${k % 10}) | d = ${encoding[k].toFixed(3)}`}
              style={{ backgroundColor: `rgb(${g},${g},${g})` }}
              className={isBmu ? 'ring-1 ring-sky-400 z-10' : ''}
            />
          );
        })}
      </div>
      {label && (
        <div className="text-[11px] font-medium text-slate-200 leading-none">{label}</div>
      )}
      {sublabel && (
        <div className="text-[10px] text-slate-400 leading-none">{sublabel}</div>
      )}
    </div>
  );
};

interface SomEncodingVisualizerProps {
  featureIds: string[];
  normalizedVector: number[];
  targetEncoding: Float32Array;
  targetBmu: number;
  topNeurons: { neuron: number; dist: number }[];
  topRetrieved: RetrievalItem[];
  onSelectSample: (sampleIndex: number) => void;
  lang: 'en' | 'zh';
}

export const SomEncodingVisualizer: React.FC<SomEncodingVisualizerProps> = ({
  featureIds,
  normalizedVector,
  targetEncoding,
  targetBmu,
  topNeurons,
  topRetrieved,
  onSelectSample,
  lang,
}) => {
  return (
    <div className="rounded-xl border border-slate-800 bg-slate-900/60 p-4 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h3 className="text-xs font-semibold uppercase tracking-wider text-sky-400">
            {lang === 'en'
              ? 'Step 3: Context-Based SOMEncoding Pipeline (Paper Fig. 8)'
              : '步骤 3：基于 SOM 上下文的 100 维特征重编码 (对应论文 Fig. 8)'}
          </h3>
          <p className="text-xs text-slate-400 mt-0.5">
            {lang === 'en'
              ? 'Normalized feature vector x̂ → Euclidean distances to all 100 SOM neurons s = [d(x̂, w₁), …, d(x̂, w₁₀₀)] (lighter = closer).'
              : '标准化特征向量 x̂ → 计算到全部 100 个神经元的欧氏距离张量 s = [d(x̂, w₁), …, d(x̂, w₁₀₀)]（越亮代表距离该神经元越近）。'}
          </p>
        </div>
        <div className="flex items-center gap-2 text-[11px] text-slate-300 bg-slate-950/70 px-2.5 py-1 rounded-lg border border-slate-800">
          <span className="text-slate-400">BMU:</span>
          <span className="font-mono text-sky-300 font-semibold">
            ({Math.floor(targetBmu / 10)}, {targetBmu % 10})
          </span>
          <span className="text-slate-600">|</span>
          <span className="text-slate-400">2nd:</span>
          <span className="font-mono text-slate-300">
            ({Math.floor(topNeurons[1].neuron / 10)}, {topNeurons[1].neuron % 10})
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-center">
        {/* Left: Normalized Feature Stem Plot (Fig. 8 Top Row) */}
        <div className="lg:col-span-5 bg-slate-950/60 rounded-lg p-3 border border-slate-800/80">
          <div className="text-[11px] font-medium text-slate-300 mb-2 flex justify-between">
            <span>
              {lang === 'en'
                ? `Normalized Feature Vector (${featureIds.length}D)`
                : `归一化输入特征向量 (${featureIds.length}维)`}
            </span>
            <span className="font-mono text-slate-500">||x̂||₂ = 1.00</span>
          </div>
          <div className="h-28 relative flex items-center justify-around px-2 border-b border-slate-800">
            {/* Zero baseline */}
            <div className="absolute left-0 right-0 top-1/2 border-t border-dashed border-slate-700/70" />
            {normalizedVector.map((v, idx) => {
              const clamped = Math.max(-1, Math.min(1, v));
              const pct = Math.abs(clamped) * 46;
              const isPos = clamped >= 0;
              return (
                <div
                  key={featureIds[idx]}
                  className="relative h-full flex-1 flex flex-col items-center justify-center group"
                  title={`${featureIds[idx]}: ${v.toFixed(3)}`}
                >
                  <div
                    style={{
                      height: `${pct}%`,
                      bottom: isPos ? '50%' : undefined,
                      top: isPos ? undefined : '50%',
                    }}
                    className={`absolute w-0.5 ${
                      isPos ? 'bg-sky-400' : 'bg-amber-400'
                    }`}
                  />
                  <div
                    style={{
                      bottom: isPos ? `calc(50% + ${pct}% - 3px)` : undefined,
                      top: isPos ? undefined : `calc(50% + ${pct}% - 3px)`,
                    }}
                    className={`absolute w-2 h-2 rounded-full ${
                      isPos ? 'bg-sky-300' : 'bg-amber-300'
                    } shadow`}
                  />
                </div>
              );
            })}
          </div>
          <div className="flex justify-around px-2 pt-1.5">
            {featureIds.map((fid) => (
              <span
                key={fid}
                className="text-[9px] font-mono text-slate-400 truncate"
                title={fid}
              >
                {fid}
              </span>
            ))}
          </div>
        </div>

        {/* Right: Target 10x10 SOMEncoding Matrix + Top-4 Retrieved SOMEncoding Matrices */}
        <div className="lg:col-span-7 bg-slate-950/60 rounded-lg p-3 border border-slate-800/80 flex flex-wrap items-center justify-around gap-3">
          <div className="flex flex-col items-center pr-3 border-r border-slate-800">
            <SomEncodingMatrix
              encoding={targetEncoding}
              size={88}
              highlightBmu={targetBmu}
              label={lang === 'en' ? 'Target 100D' : '目标街区编码'}
              sublabel={`BMU #${targetBmu}`}
            />
          </div>

          <div className="flex items-center gap-2.5 flex-wrap justify-center">
            {topRetrieved.slice(0, 4).map((item) => (
              <SomEncodingMatrix
                key={item.sampleIndex}
                encoding={item.somEncoding}
                size={72}
                highlightBmu={item.bmu}
                label={`#${item.rank} AOI ${item.aoiId}`}
                sublabel={`d = ${item.distance.toFixed(3)}`}
                onClick={() => onSelectSample(item.sampleIndex)}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
