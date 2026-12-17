import React from 'react';
import { X } from 'lucide-react';
import type { IndicatorMeta } from '../types';

interface CorrelationMatrixModalProps {
  open: boolean;
  onClose: () => void;
  indicators: IndicatorMeta[];
  pcc: number[][];
}

function corrCellBg(r: number): string {
  const mag = Math.abs(r);
  const v = Math.round(228 - mag * 195);
  return `rgb(${v}, ${v + 1}, ${v + 3})`;
}

export const CorrelationMatrixModal: React.FC<CorrelationMatrixModalProps> = ({
  open,
  onClose,
  indicators,
  pcc,
}) => {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 bg-[#111317]/55 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-[#D5D9DF] border border-[#111317] max-w-5xl w-full max-h-[90vh] overflow-y-auto p-6 shadow-2xl space-y-5">
        <div className="flex items-start justify-between gap-4 border-b border-[#111317]/20 pb-3">
          <div>
            <h2 className="text-base font-bold text-[#111317]">
              15 Urban Morphological Indicators (Table 1) &amp; Pearson Correlation Matrix (Fig. 5)
            </h2>
            <p className="text-xs text-[#4E545C] mt-0.5">
              N = 14,248 3D city blocks in New York City — Height, SurfaceRatio, BlockContent, and Block2DShape.
            </p>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 border border-[#111317]/30 hover:bg-[#111317] hover:text-white text-[#111317] cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-7 overflow-x-auto">
            <table className="border-collapse text-[10px] font-mono mx-auto">
              <thead>
                <tr>
                  <th className="p-1" />
                  {indicators.map((ind) => (
                    <th key={ind.id} className="p-1 text-[#111317] font-semibold">
                      {ind.id}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {indicators.map((rowInd, rIdx) => (
                  <tr key={rowInd.id}>
                    <td className="pr-2 py-0.5 text-right font-semibold text-[#111317]">
                      {rowInd.id}
                    </td>
                    {pcc[rIdx].map((val, cIdx) => (
                      <td
                        key={cIdx}
                        title={`${rowInd.id} × ${indicators[cIdx].id}: PCC = ${val.toFixed(3)}`}
                        style={{ backgroundColor: corrCellBg(val) }}
                        className={`w-8 h-7 text-center font-medium border border-[#111317]/15 ${
                          Math.abs(val) > 0.55 ? 'text-white font-semibold' : 'text-[#111317]'
                        }`}
                      >
                        {val.toFixed(2)}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="lg:col-span-5 max-h-[430px] overflow-y-auto pr-1 space-y-1.5">
            {indicators.map((ind) => (
              <div
                key={ind.id}
                className="p-2.5 bg-[#DCE0E5] border border-[#111317]/20 text-xs"
              >
                <div className="flex items-center justify-between">
                  <span className="font-bold text-[#111317]">
                    {ind.id} <span className="text-[#4E545C] font-normal">({ind.name})</span>
                  </span>
                  <span className="px-1.5 py-0.5 text-[10px] border border-[#111317]/25 text-[#3A3F47]">
                    {ind.category}
                  </span>
                </div>
                <p className="text-[11px] text-[#4E545C] mt-1">{ind.desc}</p>
                <div className="text-[10px] font-mono text-[#5E646C] mt-1">
                  Mean: {ind.mean.toFixed(2)} {ind.unit !== '-' ? ind.unit : ''} | Median:{' '}
                  {ind.p50.toFixed(2)} | P5–P95: [{ind.p05.toFixed(2)}, {ind.p95.toFixed(2)}]
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
