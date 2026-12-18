import React from 'react';
import { kpis } from '../data';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip as RechartsTooltip } from 'recharts';

export default function RiskCovenants({ theme }: { theme: string }) {
  const isDark = theme === 'dark';

  const reconData = [
    { name: 'Recognized Income', value: 100 - kpis.recognitionTimingRisk, fill: '#3b82f6' },
    { name: 'Timing Risk Gap', value: kpis.recognitionTimingRisk, fill: '#ef4444' }
  ];

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-2 gap-6">
        <div className="p-6 rounded-lg shadow-xl bg-[#1e293b] border border-slate-700">
          <h3 className="text-sm font-bold text-slate-400 uppercase mb-4">Orion Concentration Covenant</h3>
          <div className="space-y-4 text-sm text-slate-300">
            <div className="flex justify-between items-center p-3 bg-[#0f172a] rounded border border-slate-700">
              <span className="text-slate-500 uppercase text-[10px] tracking-widest font-bold">12.5% NAV Limit</span>
              <span className="font-mono text-lg text-white">$48.13M</span>
            </div>
            
            <div className="border border-red-500/30 rounded p-4 relative overflow-hidden bg-red-900/10">
              <div className="absolute top-0 left-0 w-1 h-full bg-red-500"></div>
              <h4 className="font-semibold mb-2 text-white">Scenario 1: Mezzanine at Par</h4>
              <div className="flex justify-between mb-1">
                <span className="text-slate-400">Net Exposure (incl. CDS)</span>
                <span className="font-mono text-white">$54.75M</span>
              </div>
              <div className="flex justify-between font-bold text-red-400">
                <span>Status</span>
                <span>BREACH</span>
              </div>
            </div>

            <div className="border border-green-500/30 rounded p-4 relative overflow-hidden bg-green-900/10">
              <div className="absolute top-0 left-0 w-1 h-full bg-green-500"></div>
              <h4 className="font-semibold mb-2 text-white">Scenario 2: Mezzanine at Recovery (42.25%)</h4>
              <div className="flex justify-between mb-1">
                <span className="text-slate-400">Net Exposure (incl. CDS)</span>
                <span className="font-mono text-white">$44.31M</span>
              </div>
              <div className="flex justify-between font-bold text-green-400">
                <span>Status</span>
                <span>COMPLIANT</span>
              </div>
            </div>

            <p className="text-[10px] text-slate-500 italic mt-2 uppercase tracking-wide">
              Note: Agent has granted 30-day standstill. Fund must finalize RSA exchange to adopt Scenario 2.
            </p>
          </div>
        </div>

        <div className="p-6 rounded-lg shadow-xl bg-[#1e293b] border border-slate-700">
          <h3 className="text-sm font-bold text-slate-400 uppercase mb-4">Recognition-Timing Risk</h3>
          
          <div className="flex items-center h-48 mb-4">
            <ResponsiveContainer width="50%" height="100%">
              <PieChart>
                <Pie data={reconData} innerRadius={60} outerRadius={80} paddingAngle={5} dataKey="value">
                  {reconData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.fill} />
                  ))}
                </Pie>
                <RechartsTooltip contentStyle={{ backgroundColor: '#1e293b', borderColor: '#334155', color: '#f1f5f9' }} />
              </PieChart>
            </ResponsiveContainer>
            <div className="w-1/2">
              <div className="text-4xl font-bold text-red-500 mb-2">{kpis.recognitionTimingRisk}%</div>
              <p className="text-xs text-slate-400 leading-relaxed">Of recognized revenue is not supported by cash received in period.</p>
            </div>
          </div>

          <div className="space-y-2 text-sm text-slate-300 mt-6">
            <h4 className="font-bold text-slate-400 uppercase text-[10px] tracking-widest mb-2">Key Variances</h4>
            <div className="flex justify-between border-b pb-2 border-slate-700">
              <span>Emberlight PIK Election</span>
              <span className="font-mono text-red-400">-$1.85M Cash Gap</span>
            </div>
            <div className="flex justify-between border-b pb-2 border-slate-700">
              <span>Orion Mezz Q4 Accrual</span>
              <span className="font-mono text-red-400">-$640k Cash Gap</span>
            </div>
            <div className="flex justify-between border-b pb-2 border-slate-700">
              <span>Orion CDS Settlement</span>
              <span className="font-mono text-green-400">+$14.4M Ops Lag</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
