import React from 'react';
import { leaseData } from '../data';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip as RechartsTooltip, Legend } from 'recharts';

export default function LeaseEconomics({ theme }: { theme: string }) {
  const isDark = theme === 'dark';

  const formatMoney = (val: number) => `$\${(val / 1000000).toFixed(2)}M`;

  const revData = [
    { name: 'Streaming Royalties', value: 4.15, fill: '#3b82f6' },
    { name: 'Sync Fees', value: 1.75, fill: '#10b981' },
    { name: 'Other', value: 0.375, fill: '#8b5cf6' },
  ];

  const costData = [
    { name: 'Base Lease', value: 1.8, fill: '#f59e0b' },
    { name: 'True-up', value: 0.537, fill: '#ef4444' },
  ];

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-2 gap-6">
        <div className="p-6 rounded-lg shadow-xl bg-[#1e293b] border border-slate-700">
          <h3 className="text-sm font-bold text-slate-400 uppercase mb-4">Content Library Economics</h3>
          <div className="flex gap-4">
            <div className="flex-1">
              <h4 className="text-[10px] font-bold text-slate-500 uppercase text-center mb-2 tracking-widest">Revenue Breakdown ($6.275M)</h4>
              <div className="h-48">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie data={revData} innerRadius={40} outerRadius={60} dataKey="value">
                      {revData.map((entry, index) => <Cell key={`cell-${index}`} fill={entry.fill} />)}
                    </Pie>
                    <RechartsTooltip formatter={(val: number) => `$${val}M`} contentStyle={{ backgroundColor: '#1e293b', borderColor: '#334155', color: '#f1f5f9' }} />
                    <Legend wrapperStyle={{ fontSize: '10px', color: '#94a3b8' }} />
                  </PieChart>
                </ResponsiveContainer>
              </div>
            </div>
            <div className="flex-1">
              <h4 className="text-[10px] font-bold text-slate-500 uppercase text-center mb-2 tracking-widest">Cost Breakdown ($2.337M)</h4>
              <div className="h-48">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie data={costData} innerRadius={40} outerRadius={60} dataKey="value">
                      {costData.map((entry, index) => <Cell key={`cell-${index}`} fill={entry.fill} />)}
                    </Pie>
                    <RechartsTooltip formatter={(val: number) => `$${val}M`} contentStyle={{ backgroundColor: '#1e293b', borderColor: '#334155', color: '#f1f5f9' }} />
                    <Legend wrapperStyle={{ fontSize: '10px', color: '#94a3b8' }} />
                  </PieChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>
          
          <div className="mt-6 flex gap-4">
            <div className="flex-1 p-4 bg-green-900/10 border border-green-500/20 rounded text-center">
              <div className="text-[10px] text-green-400 font-bold mb-1 uppercase tracking-widest">Net Contribution</div>
              <div className="text-2xl font-bold text-green-400">$3.938M</div>
            </div>
            <div className="flex-1 p-4 bg-blue-900/10 border border-blue-500/20 rounded text-center">
              <div className="text-[10px] text-blue-400 font-bold mb-1 uppercase tracking-widest">Net Margin</div>
              <div className="text-2xl font-bold text-blue-400">62.8%</div>
            </div>
          </div>
        </div>

        <div className="p-6 rounded-lg shadow-xl bg-[#1e293b] border border-slate-700 overflow-x-auto">
          <h3 className="text-sm font-bold text-slate-400 uppercase mb-4">Lease Registry</h3>
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-slate-700">
                <th className="py-2 px-2 font-semibold text-slate-400">Lease ID</th>
                <th className="py-2 px-2 font-semibold text-slate-400">Category</th>
                <th className="py-2 px-2 font-semibold text-right text-slate-400">Annual Cost</th>
                <th className="py-2 px-2 font-semibold text-slate-400">Classification</th>
              </tr>
            </thead>
            <tbody>
              {leaseData.map((row, i) => (
                <tr key={i} className="border-b border-slate-700/50 hover:bg-slate-800 transition-colors">
                  <td className="py-3 px-2 font-mono text-xs text-slate-300">{row.id}</td>
                  <td className="py-3 px-2 text-white">{row.category}</td>
                  <td className="py-3 px-2 text-right text-slate-300">{formatMoney(row.cost)}</td>
                  <td className="py-3 px-2">
                    <span className={`px-2 py-1 rounded text-xs ${row.disputed === 'YES' ? 'bg-orange-900/30 text-orange-400 font-bold' : 'text-slate-300'}`}>
                      {row.classification}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          <p className="text-[10px] text-slate-500 mt-4 italic uppercase tracking-wide leading-relaxed">
            * Content Library classification is disputed between Fund Accounting (Opex) and Portfolio Management (Investment Cost). The high net margin suggests it acts as an alternative capital structure.
          </p>
        </div>
      </div>
    </div>
  );
}
