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
  size = 92,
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
        className="grid grid-cols-10 grid-rows-10 overflow-hidden border border-[#111317]/40 group-hover:border-[#111317] transition bg-[#111317]"
      >
        {Array.from({ length: 100 }, (_, k) => {
          const t = 1 - (encoding[k] - minD) / span;
          const intensity = Math.pow(Math.max(0, Math.min(1, t)), 3.2);
          const g = Math.round(intensity * 255);
          const isBmu = highlightBmu === k;
          return (
            <div
              key={k}
              title={`Neuron (${Math.floor(k / 10)}, ${k % 10}) | d = ${encoding[k].toFixed(3)}`}
              style={{ backgroundColor: `rgb(${g},${g},${g})` }}
              className={isBmu ? 'ring-1 ring-white z-10' : ''}
            />
          );
        })}
      </div>
      {label && (
        <div className="text-[11px] font-semibold text-[#111317] leading-none">{label}</div>
      )}
      {sublabel && (
        <div className="text-[10px] font-mono text-[#5E646C] leading-none">{sublabel}</div>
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
}

export const SomEncodingVisualizer: React.FC<SomEncodingVisualizerProps> = ({
  featureIds,
  normalizedVector,
  targetEncoding,
  targetBmu,
  topNeurons,
  topRetrieved,
  onSelectSample,
}) => {
  return (
    <div className="border border-[#111317]/22 bg-[#D6DAE0]/55 p-4 space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h3 className="text-xs font-bold uppercase tracking-wider text-[#111317]">
          Step 3 · Context-Based 100D SOMEncoding (Paper Fig. 8)
        </h3>
        <div className="flex items-center gap-2 text-[11px] font-mono text-[#111317] border border-[#111317]/25 px-2.5 py-0.5">
          <span>BMU ({Math.floor(targetBmu / 10)}, {targetBmu % 10})</span>
          <span className="text-[#6E747C]">|</span>
          <span className="text-[#4E545C]">
            2nd ({Math.floor(topNeurons[1].neuron / 10)}, {topNeurons[1].neuron % 10})
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-center">
        <div className="lg:col-span-5 bg-[#DCE0E5]/70 p-3 border border-[#111317]/20">
          <div className="text-[11px] font-medium text-[#3A3F47] mb-2 flex justify-between">
            <span>Normalized Vector ({featureIds.length}D)</span>
            <span className="font-mono text-[#6E747C]">||x̂||₂ = 1.00</span>
          </div>
          <div className="h-24 relative flex items-center justify-around px-2 border-b border-[#111317]/25">
            <div className="absolute left-0 right-0 top-1/2 border-t border-dashed border-[#111317]/25" />
            {normalizedVector.map((v, idx) => {
              const clamped = Math.max(-1, Math.min(1, v));
              const pct = Math.abs(clamped) * 45;
              const isPos = clamped >= 0;
              return (
                <div
                  key={featureIds[idx]}
                  className="relative h-full flex-1 flex flex-col items-center justify-center"
                  title={`${featureIds[idx]}: ${v.toFixed(3)}`}
                >
                  <div
                    style={{
                      height: `${pct}%`,
                      bottom: isPos ? '50%' : undefined,
                      top: isPos ? undefined : '50%',
                    }}
                    className="absolute w-[1.5px] bg-[#111317]"
                  />
                  <div
                    style={{
                      bottom: isPos ? `calc(50% + ${pct}% - 2.5px)` : undefined,
                      top: isPos ? undefined : `calc(50% + ${pct}% - 2.5px)`,
                    }}
                    className="absolute w-1.5 h-1.5 bg-[#111317]"
                  />
                </div>
              );
            })}
          </div>
          <div className="flex justify-around px-2 pt-1.5">
            {featureIds.map((fid) => (
              <span key={fid} className="text-[9px] font-mono text-[#4E545C] truncate">
                {fid}
              </span>
            ))}
          </div>
        </div>

        <div className="lg:col-span-7 bg-[#DCE0E5]/70 p-3 border border-[#111317]/20 flex flex-wrap items-center justify-around gap-3">
          <div className="flex flex-col items-center pr-3 border-r border-[#111317]/20">
            <SomEncodingMatrix
              encoding={targetEncoding}
              size={84}
              highlightBmu={targetBmu}
              label="Target 100D"
              sublabel={`BMU #${targetBmu}`}
            />
          </div>

          <div className="flex items-center gap-2.5 flex-wrap justify-center">
            {topRetrieved.slice(0, 4).map((item) => (
              <SomEncodingMatrix
                key={item.sampleIndex}
                encoding={item.somEncoding}
                size={68}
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
