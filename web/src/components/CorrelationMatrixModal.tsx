import React from 'react';
import { X } from 'lucide-react';
import type { IndicatorMeta } from '../types';

interface CorrelationMatrixModalProps {
  open: boolean;
  onClose: () => void;
  indicators: IndicatorMeta[];
  pcc: number[][];
  lang: 'en' | 'zh';
}

function corrCellBg(r: number): string {
  // Viridis-like -1..1 mapping matching Paper Fig. 5
  const t = (r + 1) * 0.5;
  if (t < 0.5) {
    const u = t * 2;
    return `rgb(${Math.round(68 - u * 35)}, ${Math.round(1 + u * 144)}, ${Math.round(84 + u * 56)})`;
  }
  const u = (t - 0.5) * 2;
  return `rgb(${Math.round(33 + u * 220)}, ${Math.round(145 + u * 86)}, ${Math.round(140 - u * 103)})`;
}

export const CorrelationMatrixModal: React.FC<CorrelationMatrixModalProps> = ({
  open,
  onClose,
  indicators,
  pcc,
  lang,
}) => {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-slate-900 border border-slate-700 rounded-2xl max-w-5xl w-full max-h-[90vh] overflow-y-auto p-6 shadow-2xl space-y-6">
        <div className="flex items-start justify-between gap-4">
          <div>
            <h2 className="text-lg font-bold text-white">
              {lang === 'en'
                ? '15 Urban Morphological Indicators (Table 1) & Pearson Correlation Heatmap (Fig. 5)'
                : '15 项三维街区形态指标定义 (论文 Table 1) 与 Pearson 相关性矩阵 (Fig. 5)'}
            </h2>
            <p className="text-xs text-slate-400 mt-1">
              {lang === 'en'
                ? 'Computed across N = 14,248 3D city blocks in New York City spanning Height, SurfaceRatio, BlockContent, and Block2DShape.'
                : '基于纽约市 14,248 个三维街区样本计算，涵盖高度 (Height)、表面率 (SurfaceRatio)、街区内容 (BlockContent) 与二维形状 (Block2DShape) 四大维度。'}
            </p>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* 15x15 Heatmap */}
          <div className="lg:col-span-7 overflow-x-auto">
            <table className="border-collapse text-[10px] font-mono mx-auto">
              <thead>
                <tr>
                  <th className="p-1" />
                  {indicators.map((ind) => (
                    <th key={ind.id} className="p-1 text-slate-300 font-semibold">
                      {ind.id}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {indicators.map((rowInd, rIdx) => (
                  <tr key={rowInd.id}>
                    <td className="pr-2 py-0.5 text-right font-semibold text-slate-300">
                      {rowInd.id}
                    </td>
                    {pcc[rIdx].map((val, cIdx) => (
                      <td
                        key={cIdx}
                        title={`${rowInd.id} × ${indicators[cIdx].id}: PCC = ${val.toFixed(3)}`}
                        style={{ backgroundColor: corrCellBg(val) }}
                        className={`w-8 h-7 text-center font-medium border border-slate-900/40 ${
                          val > 0.65 ? 'text-slate-950 font-bold' : 'text-white'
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

          {/* Indicator Definitions Table */}
          <div className="lg:col-span-5 max-h-[430px] overflow-y-auto pr-1 space-y-1.5">
            {indicators.map((ind) => (
              <div
                key={ind.id}
                className="p-2.5 rounded-lg bg-slate-950/70 border border-slate-800 text-xs"
              >
                <div className="flex items-center justify-between">
                  <span className="font-semibold text-sky-300">
                    {ind.id}{' '}
                    <span className="text-slate-300 font-normal">
                      ({lang === 'en' ? ind.name : ind.nameZh})
                    </span>
                  </span>
                  <span className="px-1.5 py-0.5 text-[10px] rounded bg-slate-800 text-slate-300">
                    {ind.category}
                  </span>
                </div>
                <p className="text-[11px] text-slate-400 mt-1">{ind.desc}</p>
                <div className="text-[10px] font-mono text-slate-500 mt-1">
                  NYC Mean: {ind.mean.toFixed(2)} {ind.unit !== '-' ? ind.unit : ''} | Median:{' '}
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
