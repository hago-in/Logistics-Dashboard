import React from 'react';
import { hedgeEffectivenessData } from '../data';

export default function Derivatives({ theme }: { theme: string }) {
  const isDark = theme === 'dark';

  const formatMoney = (val: number) => `\${val < 0 ? '-' : ''}$\${Math.abs(val / 1000000).toFixed(2)}M`;

  return (
    <div className="space-y-6">
      <div className="p-6 rounded-lg shadow-xl bg-[#1e293b] border border-slate-700 overflow-x-auto">
        <h3 className="text-sm font-bold text-slate-400 uppercase mb-4">Hedge Effectiveness Scorecard</h3>
        <table className="w-full text-left text-sm">
          <thead>
            <tr className="border-b border-slate-700">
              <th className="py-3 px-4 font-semibold text-slate-400">Hedge Type</th>
              <th className="py-3 px-4 font-semibold text-right text-slate-400">Notional</th>
              <th className="py-3 px-4 font-semibold text-right text-slate-400">Hedge P&L</th>
              <th className="py-3 px-4 font-semibold text-right text-slate-400">Exposure Mvmt</th>
              <th className="py-3 px-4 font-semibold text-right text-slate-400">Ratio</th>
              <th className="py-3 px-4 font-semibold text-slate-400">Status</th>
            </tr>
          </thead>
          <tbody>
            {hedgeEffectivenessData.map((row, i) => (
              <tr key={i} className="border-b border-slate-700/50 hover:bg-slate-800 transition-colors">
                <td className="py-3 px-4 font-medium text-white">{row.type}</td>
                <td className="py-3 px-4 text-right text-slate-300">{formatMoney(row.notional)}</td>
                <td className={`py-3 px-4 text-right ${row.pnl < 0 ? 'text-red-400' : 'text-green-400'}`}>{formatMoney(row.pnl)}</td>
                <td className={`py-3 px-4 text-right ${row.exposureMvmt < 0 ? 'text-red-400' : 'text-green-400'}`}>{formatMoney(row.exposureMvmt)}</td>
                <td className="py-3 px-4 text-right font-mono text-slate-300">{row.ratio.toFixed(2)}</td>
                <td className="py-3 px-4">
                  <span className={`px-2 py-1 rounded text-xs font-bold ${
                    row.status === 'EFFECTIVE' ? 'bg-green-900/30 text-green-400' :
                    row.status === 'PARTIALLY EFFECTIVE' ? 'bg-yellow-900/30 text-yellow-400' :
                    'bg-red-900/30 text-red-400'
                  }`}>
                    {row.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="grid grid-cols-2 gap-6">
        <div className="p-6 rounded-lg shadow-xl bg-[#1e293b] border-t-4 border-t-red-500 border-x border-b border-slate-700">
          <h3 className="text-sm font-bold text-slate-400 uppercase mb-2">GBP FX Forward - WTM-FX-0044</h3>
          <div className="space-y-3 mt-4 text-sm text-slate-300">
            <div className="flex justify-between border-b pb-2 border-slate-700">
              <span className="text-slate-500">Contract</span>
              <span className="font-mono text-white">Bought £22.4M / Sold $30.46M</span>
            </div>
            <div className="flex justify-between border-b pb-2 border-slate-700">
              <span className="text-slate-500">Contract Rate</span>
              <span className="font-mono text-white">1.3600</span>
            </div>
            <div className="flex justify-between border-b pb-2 border-slate-700">
              <span className="text-slate-500">Fixing Rate</span>
              <span className="font-mono text-white">1.2585</span>
            </div>
            <div className="flex justify-between border-b pb-2 border-slate-700">
              <span className="text-slate-500">Realized P&L</span>
              <span className="font-mono text-red-400">-$2.27M</span>
            </div>
            <div className="mt-4 p-3 bg-red-900/20 text-red-300 rounded text-xs font-medium border-l-4 border-red-500">
              CRITICAL: Direction was executed incorrectly. The fund bought GBP forward instead of selling, doubling the exposure to GBP depreciation.
            </div>
          </div>
        </div>

        <div className="p-6 rounded-lg shadow-xl bg-[#1e293b] border-t-4 border-t-yellow-500 border-x border-b border-slate-700">
          <h3 className="text-sm font-bold text-slate-400 uppercase mb-2">JPY FX Forward - WTM-FX-0045</h3>
          <div className="space-y-3 mt-4 text-sm text-slate-300">
            <div className="flex justify-between border-b pb-2 border-slate-700">
              <span className="text-slate-500">Contract</span>
              <span className="font-mono text-white">Sold ¥2.4B / Bought $15.78M</span>
            </div>
            <div className="flex justify-between border-b pb-2 border-slate-700">
              <span className="text-slate-500">Contract Rate</span>
              <span className="font-mono text-white">152.00</span>
            </div>
            <div className="flex justify-between border-b pb-2 border-slate-700">
              <span className="text-slate-500">Fixing Rate</span>
              <span className="font-mono text-white">156.85</span>
            </div>
            <div className="flex justify-between border-b pb-2 border-slate-700">
              <span className="text-slate-500">Realized P&L</span>
              <span className="font-mono text-red-400">-$493.8K</span>
            </div>
            <div className="mt-4 p-3 bg-yellow-900/20 text-yellow-300 rounded text-xs font-medium border-l-4 border-yellow-500">
              WARNING: Loan notional reset to ¥2.73B on Nov 6. The forward was not resized and is under-hedging the exposure.
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
