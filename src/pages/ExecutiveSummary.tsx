import React from 'react';
import { kpis, alerts, waterfallData } from '../data';
import { BarChart, Bar, Cell, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

export default function ExecutiveSummary({ theme }: { theme: string }) {
  const isDark = theme === 'dark';
  
  const scorecard = [
    { label: 'Net Yield (Fully Loaded)', value: kpis.netYieldFullyLoaded, target: '> 0%', status: 'danger' },
    { label: 'Net Yield (Pre-Leverage)', value: kpis.netYieldPreLeverage, target: '> 5%', status: 'success' },
    { label: 'ROE', value: kpis.roe, target: '> 8%', status: 'danger' },
    { label: 'Debt/Equity', value: kpis.debtEquity, target: '< 1.5x', status: 'success' },
    { label: 'Interest Coverage', value: kpis.interestCoverage, target: '> 1.5x', status: 'success' },
    { label: 'Asset Coverage', value: kpis.assetCoverage, target: '> 1.55x', status: 'success' },
  ];

  return (
    <div className="space-y-6">
      {/* KPI Scorecard */}
      <div className="grid grid-cols-6 gap-4">
        {scorecard.map((kpi, i) => {
          const colorClass = kpi.status === 'success' ? 'border-t-green-500' : kpi.status === 'danger' ? 'border-t-red-500' : 'border-t-yellow-500';
          const textColorClass = kpi.status === 'success' ? 'text-green-400' : kpi.status === 'danger' ? 'text-red-400' : 'text-yellow-400';
          return (
            <div key={i} className={`bg-[#1e293b] border-t-4 ${colorClass} p-4 rounded-lg shadow-xl`}>
              <p className="text-[10px] text-slate-400 uppercase font-bold truncate">{kpi.label}</p>
              <h3 className="text-2xl font-bold text-white my-1">
                {typeof kpi.value === 'number' && (kpi.label.includes('Yield') || kpi.label.includes('ROE')) ? `${kpi.value.toFixed(2)}%` : 
                 typeof kpi.value === 'number' && (kpi.label.includes('Coverage') || kpi.label.includes('Debt')) ? `${kpi.value.toFixed(2)}x` : kpi.value}
              </h3>
              <p className={`text-[10px] ${textColorClass} font-medium`}>Target: {kpi.target}</p>
            </div>
          );
        })}
      </div>

      {/* Alerts */}
      <div className="space-y-2">
        {alerts.map((alert, i) => {
          const levelClass = alert.level === 'critical' ? 'bg-red-900/20 border-red-500 text-red-200' :
                             alert.level === 'high' ? 'bg-yellow-900/20 border-yellow-500 text-yellow-200' :
                             'bg-yellow-900/20 border-yellow-500 text-yellow-200';
          const icon = alert.level === 'critical' ? '⚠️' : '⚡';
          const badgeClass = alert.level === 'critical' ? 'text-red-400' : 'text-yellow-400';
          
          return (
            <div key={i} className={`flex items-center border-l-4 p-3 rounded ${levelClass}`}>
              <span className="mr-3">{icon}</span>
              <p className="text-xs font-medium">{alert.text}</p>
              <span className={`ml-auto text-[10px] font-bold uppercase ${badgeClass}`}>{alert.level}</span>
            </div>
          );
        })}
      </div>

      {/* Charts */}
      <div className="grid grid-cols-2 gap-6">
        <div className="bg-[#1e293b] p-6 rounded-lg border border-slate-700">
          <h4 className="text-sm font-bold text-slate-400 uppercase mb-4">Revenue to Net Income Bridge</h4>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={waterfallData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" opacity={0.1} />
                <XAxis dataKey="name" tick={{fontSize: 10, fill: '#94a3b8'}} />
                <YAxis tick={{fontSize: 10, fill: '#94a3b8'}} tickFormatter={(val) => `$${val}M`} />
                <Tooltip formatter={(val: number) => `$${val}M`} contentStyle={{ backgroundColor: '#1e293b', borderColor: '#334155', color: '#f1f5f9' }} />
                <Bar dataKey="value">
                  {waterfallData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.value > 0 ? '#3b82f6' : entry.value === -5.0 && entry.name === 'Net Income' ? '#475569' : '#f87171'} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="space-y-4">
          <div className="bg-[#1e293b] p-4 rounded-lg border border-slate-700 h-1/2 flex flex-col justify-center">
            <h4 className="text-[10px] font-bold text-slate-500 uppercase text-center mb-4">Hedge Effectiveness</h4>
            <div className="relative flex justify-center items-center py-4">
              <svg className="w-32 h-32 transform -rotate-90">
                <circle cx="64" cy="64" r="54" stroke="currentColor" strokeWidth="10" fill="transparent" className="text-slate-800" />
                <circle cx="64" cy="64" r="54" stroke="currentColor" strokeWidth="10" fill="transparent" strokeDasharray="339.29" strokeDashoffset="288.7" className="text-red-500" />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-2xl font-bold text-white">14.9%</span>
                <span className="text-[8px] text-red-400 font-bold">FAILING</span>
              </div>
            </div>
          </div>
          <div className="bg-[#1e293b] p-4 rounded-lg border border-slate-700 h-1/2 flex flex-col justify-center">
            <h4 className="text-[10px] font-bold text-slate-500 uppercase text-center mb-4">Recognition-Timing Risk</h4>
            <div className="relative flex justify-center items-center py-4">
              <svg className="w-32 h-32 transform -rotate-90">
                <circle cx="64" cy="64" r="54" stroke="currentColor" strokeWidth="10" fill="transparent" className="text-slate-800" />
                <circle cx="64" cy="64" r="54" stroke="currentColor" strokeWidth="10" fill="transparent" strokeDasharray="339.29" strokeDashoffset={`${339.29 - (339.29 * kpis.recognitionTimingRisk) / 100}`} className="text-yellow-500" />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-2xl font-bold text-white">{kpis.recognitionTimingRisk}%</span>
                <span className="text-[8px] text-yellow-400 font-bold">ELEVATED</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
