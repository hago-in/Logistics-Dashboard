import React, { useState } from 'react';
import { loans } from '../data';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, ScatterChart, Scatter, ZAxis } from 'recharts';

export default function LoanPortfolio({ theme }: { theme: string }) {
  const isDark = theme === 'dark';
  const [industryFilter, setIndustryFilter] = useState('All');
  
  const filteredLoans = loans.filter(l => industryFilter === 'All' || l.industry === industryFilter);
  const industries = ['All', ...Array.from(new Set(loans.map(l => l.industry)))];

  const industryData = Array.from(new Set(loans.map(l => l.industry))).map(ind => ({
    name: ind,
    value: loans.filter(l => l.industry === ind).reduce((sum, l) => sum + l.balance, 0) / 1000000
  }));

  const formatMoney = (val: number) => `$\${(val / 1000000).toFixed(1)}M`;

  return (
    <div className="space-y-6">
      <div className="flex gap-4">
        <select 
          className="border rounded px-3 py-2 bg-[#0f172a] border-slate-700 text-slate-300"
          value={industryFilter}
          onChange={(e) => setIndustryFilter(e.target.value)}
        >
          {industries.map(ind => <option key={ind} value={ind}>{ind}</option>)}
        </select>
      </div>

      <div className="p-6 rounded-lg shadow-xl bg-[#1e293b] border border-slate-700 overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead>
            <tr className="border-b border-slate-700">
              <th className="py-3 px-4 font-semibold text-slate-400">ID</th>
              <th className="py-3 px-4 font-semibold text-slate-400">Obligor</th>
              <th className="py-3 px-4 font-semibold text-slate-400">Industry</th>
              <th className="py-3 px-4 font-semibold text-right text-slate-400">Balance</th>
              <th className="py-3 px-4 font-semibold text-right text-slate-400">Rate</th>
              <th className="py-3 px-4 font-semibold text-slate-400">Risk</th>
            </tr>
          </thead>
          <tbody>
            {filteredLoans.map((loan) => (
              <tr key={loan.id} className="border-b border-slate-700/50 hover:bg-slate-800 transition-colors">
                <td className="py-3 px-4 font-mono text-xs text-slate-300">{loan.id}</td>
                <td className="py-3 px-4 font-medium text-white">{loan.obligor}</td>
                <td className="py-3 px-4 text-slate-300">{loan.industry}</td>
                <td className="py-3 px-4 text-right text-slate-300">{formatMoney(loan.balance)}</td>
                <td className="py-3 px-4 text-right text-slate-300">{loan.interest.toFixed(2)}%</td>
                <td className="py-3 px-4">
                  <span className={`px-2 py-1 rounded text-xs font-bold ${
                    loan.risk === 'LOW' ? 'bg-green-900/30 text-green-400' :
                    loan.risk === 'MEDIUM' ? 'bg-yellow-900/30 text-yellow-400' :
                    'bg-red-900/30 text-red-400'
                  }`}>
                    {loan.risk}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="grid grid-cols-2 gap-6">
        <div className="p-6 rounded-lg shadow-xl bg-[#1e293b] border border-slate-700">
          <h3 className="text-sm font-bold text-slate-400 uppercase mb-4">Industry Concentration</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={industryData} layout="vertical" margin={{ top: 5, right: 30, left: 40, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" opacity={0.1} horizontal={false} />
                <XAxis type="number" tickFormatter={(val) => `$${val}M`} tick={{fontSize: 10, fill: '#94a3b8'}} />
                <YAxis dataKey="name" type="category" width={100} tick={{fontSize: 10, fill: '#94a3b8'}} />
                <Tooltip formatter={(val: number) => `$${val.toFixed(1)}M`} contentStyle={{ backgroundColor: '#1e293b', borderColor: '#334155', color: '#f1f5f9' }} />
                <Bar dataKey="value" fill="#3b82f6" radius={[0, 4, 4, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
        
        <div className="p-6 rounded-lg shadow-xl bg-[#1e293b] border border-slate-700">
          <h3 className="text-sm font-bold text-slate-400 uppercase mb-4">Risk Scatter (Delinquency vs Rate)</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <ScatterChart margin={{ top: 20, right: 20, bottom: 20, left: 20 }}>
                <CartesianGrid strokeDasharray="3 3" opacity={0.1} />
                <XAxis type="number" dataKey="delinq" name="Days Delinquent" unit="d" tick={{fontSize: 10, fill: '#94a3b8'}} />
                <YAxis type="number" dataKey="interest" name="Interest Rate" unit="%" tick={{fontSize: 10, fill: '#94a3b8'}} />
                <ZAxis type="number" dataKey="balance" range={[100, 1000]} name="Balance" />
                <Tooltip cursor={{ strokeDasharray: '3 3' }} contentStyle={{ backgroundColor: '#1e293b', borderColor: '#334155', color: '#f1f5f9' }} />
                <Scatter name="Loans" data={loans} fill="#8b5cf6" opacity={0.6} />
              </ScatterChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
}
