import React from 'react';
import { revolverData } from '../data';

export default function CashFlow({ theme }: { theme: string }) {
  const isDark = theme === 'dark';

  const formatMoney = (val: number) => `$\${(val / 1000000).toFixed(2)}M`;

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-4 gap-4">
        <div className="p-5 rounded-lg shadow-xl bg-[#1e293b] border-t-4 border-blue-500 border-x border-b border-slate-700">
          <div className="text-[10px] uppercase font-bold text-slate-400 mb-1">Operating Cash</div>
          <div className="text-2xl font-bold text-white">$41.97M</div>
        </div>
        <div className="p-5 rounded-lg shadow-xl bg-[#1e293b] border-t-4 border-blue-500 border-x border-b border-slate-700">
          <div className="text-[10px] uppercase font-bold text-slate-400 mb-1">Undrawn Revolver</div>
          <div className="text-2xl font-bold text-white">$23.25M</div>
        </div>
        <div className="p-5 rounded-lg shadow-xl bg-[#1e293b] border-t-4 border-blue-500 border-x border-b border-slate-700">
          <div className="text-[10px] uppercase font-bold text-slate-400 mb-1">Undrawn LP Commitments</div>
          <div className="text-2xl font-bold text-white">$78.20M</div>
        </div>
        <div className="p-5 rounded-lg shadow-xl bg-[#1e293b] border-t-4 border-green-500 border-x border-b border-slate-700">
          <div className="text-[10px] uppercase font-bold text-slate-400 mb-1">Total Liquidity</div>
          <div className="text-2xl font-bold text-green-400">$143.42M</div>
        </div>
      </div>

      <div className="p-6 rounded-lg shadow-xl bg-[#1e293b] border border-slate-700 overflow-x-auto">
        <h3 className="text-sm font-bold text-slate-400 uppercase mb-4">Revolver Utilization (WTM-L-0006 & BLA-0128)</h3>
        <table className="w-full text-left text-sm">
          <thead>
            <tr className="border-b border-slate-700">
              <th className="py-3 px-4 font-semibold text-slate-400">Facility ID</th>
              <th className="py-3 px-4 font-semibold text-slate-400">Obligor</th>
              <th className="py-3 px-4 font-semibold text-right text-slate-400">Commitment</th>
              <th className="py-3 px-4 font-semibold text-right text-slate-400">Drawn</th>
              <th className="py-3 px-4 font-semibold text-right text-slate-400">Undrawn</th>
              <th className="py-3 px-4 font-semibold text-right text-slate-400">Util %</th>
              <th className="py-3 px-4 font-semibold text-right text-slate-400">Fees (bps)</th>
            </tr>
          </thead>
          <tbody>
            {revolverData.map((row, i) => (
              <tr key={i} className="border-b border-slate-700/50 hover:bg-slate-800 transition-colors">
                <td className="py-3 px-4 font-mono text-slate-300">{row.facility}</td>
                <td className="py-3 px-4 font-medium text-white">{row.obligor}</td>
                <td className="py-3 px-4 text-right text-slate-300">{formatMoney(row.commitment)}</td>
                <td className="py-3 px-4 text-right font-medium text-blue-400">{formatMoney(row.drawn)}</td>
                <td className="py-3 px-4 text-right text-slate-500">{formatMoney(row.undrawn)}</td>
                <td className="py-3 px-4 text-right">
                  <div className="flex items-center justify-end gap-2 text-slate-300">
                    <span>{row.utilPct}%</span>
                    <div className="w-16 h-2 bg-slate-800 rounded-full overflow-hidden">
                      <div className="h-full bg-blue-500" style={{ width: `${row.utilPct}%` }}></div>
                    </div>
                  </div>
                </td>
                <td className="py-3 px-4 text-right text-slate-300">Unused: {row.unusedFee} | Util: {row.utilFee}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
