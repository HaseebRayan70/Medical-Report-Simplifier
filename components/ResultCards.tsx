import React from 'react';
import { AnalysisResult } from '../types';
import { processTextWithTooltips } from '../utils';

interface ResultCardsProps {
  result: AnalysisResult;
}

const StatusBadge: React.FC<{ status: string }> = ({ status }) => {
  const colors = {
    'Normal': 'bg-emerald-100 text-emerald-800 border-emerald-200',
    'Attention': 'bg-amber-100 text-amber-800 border-amber-200',
    'Critical': 'bg-red-100 text-red-800 border-red-200',
    'Info': 'bg-blue-100 text-blue-800 border-blue-200'
  };
  const styles = colors[status as keyof typeof colors] || colors['Info'];
  
  return (
    <span className={`px-2 py-0.5 rounded-full text-xs font-bold border ${styles}`}>
      {status}
    </span>
  );
};

const ResultCards: React.FC<ResultCardsProps> = ({ result }) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 print-only">
      {/* Findings Card */}
      <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden col-span-1 md:col-span-2 card-break-inside-avoid">
        <div className="bg-gradient-to-r from-blue-50 to-indigo-50 px-6 py-4 border-b border-blue-100 flex items-center gap-3">
          <span className="text-2xl">🏥</span>
          <h3 className="text-lg font-bold text-blue-900">What The Doctor Found</h3>
        </div>
        <div className="p-6">
          <p className="text-slate-700 leading-relaxed text-lg">
            {processTextWithTooltips(result.doctorFound)}
          </p>
        </div>
      </div>

      {/* Test Results */}
      <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden card-break-inside-avoid">
        <div className="bg-gradient-to-r from-emerald-50 to-teal-50 px-6 py-4 border-b border-emerald-100 flex items-center gap-3">
          <span className="text-2xl">🧪</span>
          <h3 className="text-lg font-bold text-emerald-900">Your Test Results</h3>
        </div>
        <div className="p-0">
          {result.testResults.map((test, i) => (
            <div key={i} className="p-5 border-b border-slate-100 last:border-0 hover:bg-slate-50 transition-colors">
              <div className="flex justify-between items-start mb-2">
                <h4 className="font-bold text-slate-800 text-base">{test.name}</h4>
                <StatusBadge status={test.status} />
              </div>
              <div className="flex items-baseline gap-2 mb-2 font-mono text-sm text-slate-600">
                <span className="font-bold text-slate-900">{test.value}</span>
                {test.normalRange && <span className="text-xs text-slate-400">(Normal: {test.normalRange})</span>}
              </div>
              <p className="text-slate-600 text-sm">{processTextWithTooltips(test.meaning)}</p>
            </div>
          ))}
          {result.testResults.length === 0 && (
            <div className="p-6 text-slate-400 text-center italic">No specific lab results found in this report.</div>
          )}
        </div>
      </div>

      {/* Medications */}
      <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden card-break-inside-avoid">
        <div className="bg-gradient-to-r from-purple-50 to-pink-50 px-6 py-4 border-b border-purple-100 flex items-center gap-3">
          <span className="text-2xl">💊</span>
          <h3 className="text-lg font-bold text-purple-900">Your Medications</h3>
        </div>
        <div className="p-0">
          {result.medications.map((med, i) => (
            <div key={i} className="p-5 border-b border-slate-100 last:border-0 hover:bg-slate-50 transition-colors">
              <h4 className="font-bold text-slate-800 mb-1 flex items-center gap-2">
                {med.name} 
                <span className="text-xs font-normal bg-slate-100 px-2 py-0.5 rounded text-slate-600">{med.dosage}</span>
              </h4>
              <p className="text-sm text-purple-700 font-medium mb-1">Why: {med.reason}</p>
              <p className="text-sm text-slate-500 italic">Instruction: {med.instruction}</p>
            </div>
          ))}
          {result.medications.length === 0 && (
            <div className="p-6 text-slate-400 text-center italic">No medications listed in this report.</div>
          )}
        </div>
      </div>

      {/* Next Steps */}
      <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden col-span-1 md:col-span-2 card-break-inside-avoid">
        <div className="bg-gradient-to-r from-emerald-50 to-green-50 px-6 py-4 border-b border-emerald-100 flex items-center gap-3">
          <span className="text-2xl">✅</span>
          <h3 className="text-lg font-bold text-emerald-900">What To Do Next</h3>
        </div>
        <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
                <h4 className="font-bold text-slate-800 mb-4 flex items-center gap-2 text-sm uppercase tracking-wide">
                    <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
                    Immediate Actions
                </h4>
                <ul className="space-y-3">
                    {result.nextSteps.immediate.map((step, i) => (
                        <li key={i} className="flex items-start gap-3">
                            <input type="checkbox" className="mt-1 w-4 h-4 text-emerald-600 rounded border-slate-300 focus:ring-emerald-500" />
                            <span className="text-slate-700 text-sm">{processTextWithTooltips(step)}</span>
                        </li>
                    ))}
                    {result.nextSteps.immediate.length === 0 && <li className="text-slate-400 text-sm italic">No immediate actions detected.</li>}
                </ul>
            </div>
            
            <div>
                 <h4 className="font-bold text-slate-800 mb-4 flex items-center gap-2 text-sm uppercase tracking-wide">
                    <span className="w-2 h-2 rounded-full bg-blue-500"></span>
                    Lifestyle & Ongoing
                </h4>
                <ul className="space-y-3">
                    {[...result.nextSteps.shortTerm, ...result.nextSteps.ongoing].map((step, i) => (
                        <li key={i} className="flex items-start gap-3">
                            <input type="checkbox" className="mt-1 w-4 h-4 text-blue-600 rounded border-slate-300 focus:ring-blue-500" />
                            <span className="text-slate-700 text-sm">{processTextWithTooltips(step)}</span>
                        </li>
                    ))}
                     {[...result.nextSteps.shortTerm, ...result.nextSteps.ongoing].length === 0 && <li className="text-slate-400 text-sm italic">No specific lifestyle changes listed.</li>}
                </ul>
            </div>
        </div>
      </div>
    </div>
  );
};

export default ResultCards;
