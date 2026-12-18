import React from 'react';
import { caseMemo } from '../memo';

// simple markdown parser for the memo text
const parseMarkdown = (text: string) => {
  return text.split('\n').map((line, index) => {
    if (line.startsWith('# ')) {
      return <h1 key={index} className="text-3xl font-bold mt-8 mb-4">{line.replace('# ', '')}</h1>;
    } else if (line.startsWith('## ')) {
      return <h2 key={index} className="text-2xl font-bold mt-8 mb-4 border-b pb-2">{line.replace('## ', '')}</h2>;
    } else if (line.startsWith('### ')) {
      return <h3 key={index} className="text-xl font-bold mt-6 mb-3">{line.replace('### ', '')}</h3>;
    } else if (line.startsWith('**') && line.includes('**', 2) && line.split('**').length === 3) {
      // Very basic bold line handler
       const parts = line.split('**');
       return <p key={index} className="mb-2"><strong>{parts[1]}</strong>{parts[2]}</p>;
    } else if (line.startsWith('* **')) {
       // Bullet with bold start
       const parts = line.substring(2).split('**');
       return <li key={index} className="ml-6 list-disc mb-1"><strong>{parts[1]}</strong>{parts[2]}</li>;
    } else if (line.startsWith('* ')) {
      return <li key={index} className="ml-6 list-disc mb-1">{line.replace('* ', '')}</li>;
    } else if (line.startsWith('|')) {
       // Just preformat tables for simplicity
       return <div key={index} className="font-mono text-xs whitespace-pre overflow-x-auto bg-[#0f172a] border border-slate-700 text-slate-300 p-3 my-2 rounded-lg">{line}</div>;
    } else if (line === '---') {
      return <hr key={index} className="my-8 border-slate-700" />;
    } else if (line.trim() === '') {
      return <div key={index} className="h-2"></div>;
    } else {
      return <p key={index} className="mb-2 leading-relaxed">{line}</p>;
    }
  });
};

export default function CaseMemoPage({ theme }: { theme: string }) {
  const isDark = theme === 'dark';

  return (
    <div className="max-w-4xl mx-auto p-12 rounded-lg shadow-2xl bg-[#1e293b] border border-slate-700 text-slate-300">
      <div className="prose prose-sm md:prose-base max-w-none prose-invert prose-slate prose-headings:text-white prose-a:text-blue-400 prose-strong:text-white prose-td:border-slate-700 prose-th:border-slate-700">
        {parseMarkdown(caseMemo)}
      </div>
    </div>
  );
}
