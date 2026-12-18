import { useState } from 'react';
import { LayoutDashboard, FileText, TrendingUp, ShieldAlert, DollarSign, BookOpen, FileCode2 } from 'lucide-react';
import ExecutiveSummary from './pages/ExecutiveSummary';
import LoanPortfolio from './pages/LoanPortfolio';
import Derivatives from './pages/Derivatives';
import RiskCovenants from './pages/RiskCovenants';
import CashFlow from './pages/CashFlow';
import LeaseEconomics from './pages/LeaseEconomics';
import CaseMemoPage from './pages/CaseMemoPage';

export default function App() {
  const [activeTab, setActiveTab] = useState('executive');

  const navItems = [
    { id: 'executive', label: 'Executive Summary', icon: LayoutDashboard },
    { id: 'loans', label: 'Loan Portfolio', icon: FileText },
    { id: 'derivatives', label: 'Derivatives & Hedges', icon: TrendingUp },
    { id: 'risk', label: 'Risk & Covenants', icon: ShieldAlert },
    { id: 'cash', label: 'Cash Flow & Liquidity', icon: DollarSign },
    { id: 'lease', label: 'Lease Economics', icon: BookOpen },
    { id: 'memo', label: 'Case Memo', icon: FileCode2 },
  ];

  return (
    <div className="flex h-screen w-full bg-[#0f172a] text-slate-200 font-sans overflow-hidden">
      {/* Sidebar */}
      <aside className="w-64 bg-[#1e293b] border-r border-slate-700 flex flex-col shrink-0">
        <div className="p-6 border-b border-slate-700">
          <h1 className="text-lg font-bold text-white tracking-tight uppercase">Whitmore <span className="text-blue-400">Credit</span></h1>
          <p className="text-[10px] text-slate-400 mt-1 uppercase tracking-widest">Fund II, L.P. Dashboard</p>
        </div>
        
        <nav className="flex-1 py-4">
          <div className="px-4 mb-2 text-[10px] uppercase tracking-widest text-slate-500 font-bold">Management</div>
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`w-full flex items-center px-6 py-3 transition-colors
                  ${isActive ? 'bg-blue-600/10 border-r-4 border-blue-500 text-blue-400' : 'hover:bg-slate-800 text-slate-400'}
                `}
              >
                <Icon className="w-4 h-4 mr-3" />
                <span className="text-sm font-medium">{item.label}</span>
              </button>
            );
          })}
          
          <div className="px-4 mt-6 mb-2 text-[10px] uppercase tracking-widest text-slate-500 font-bold">Global Filters</div>
          <div className="px-6 space-y-4 mt-2 text-left">
            <div>
              <label className="text-[10px] text-slate-500">PERIOD</label>
              <select className="w-full bg-[#0f172a] border border-slate-700 rounded px-2 py-1 text-xs mt-1 text-slate-300">
                <option>FY 2025 (Q4)</option>
              </select>
            </div>
            <div>
              <label className="text-[10px] text-slate-500">ASSET CLASS</label>
              <select className="w-full bg-[#0f172a] border border-slate-700 rounded px-2 py-1 text-xs mt-1 text-slate-300">
                <option>All Assets</option>
                <option>Loans</option>
                <option>Derivatives</option>
              </select>
            </div>
          </div>
        </nav>
        
        <div className="p-4 border-t border-slate-700">
          <button className="w-full py-2 bg-blue-600 hover:bg-blue-500 text-white rounded text-xs font-bold transition-colors">
            EXPORT REPORT
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col bg-[#0f172a] overflow-auto">
        <header className="h-16 border-b border-slate-800 flex items-center justify-between px-8 bg-[#0f172a] shrink-0">
          <div className="flex items-center space-x-4">
            <h2 className="text-xl font-light text-white">
              {navItems.find(i => i.id === activeTab)?.label}
            </h2>
            <span className="px-2 py-1 rounded bg-slate-800 text-[10px] text-slate-400 border border-slate-700">AS OF DEC 31, 2025</span>
          </div>
          <div className="flex items-center space-x-6">
            <div className="text-right">
              <div className="text-[10px] text-slate-500 uppercase tracking-tighter">NAV / TOTAL CAPITAL</div>
              <div className="text-sm font-mono text-white">$421.80M / $500M</div>
            </div>
          </div>
        </header>

        <div className="p-8 flex-1 flex flex-col space-y-6 overflow-y-auto">
          {activeTab === 'executive' && <ExecutiveSummary theme="dark" />}
          {activeTab === 'loans' && <LoanPortfolio theme="dark" />}
          {activeTab === 'derivatives' && <Derivatives theme="dark" />}
          {activeTab === 'risk' && <RiskCovenants theme="dark" />}
          {activeTab === 'cash' && <CashFlow theme="dark" />}
          {activeTab === 'lease' && <LeaseEconomics theme="dark" />}
          {activeTab === 'memo' && <CaseMemoPage theme="dark" />}
        </div>
      </main>
    </div>
  );
}
