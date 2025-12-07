import React from 'react';
import { AnalysisResult } from '../types';

interface ActionPanelProps {
  result: AnalysisResult;
}

const ActionPanel: React.FC<ActionPanelProps> = ({ result }) => {
  return (
    <div className="space-y-6 print-only">
      
      {/* What This Means Summary */}
      <div className="bg-blue-50 rounded-xl p-6 border border-blue-100 card-break-inside-avoid">
         <h3 className="text-blue-900 font-bold flex items-center gap-2 mb-3">
            <span className="text-xl">💡</span> What This Means For You
         </h3>
         <p className="text-blue-800 leading-relaxed">
            {result.summary}
         </p>
      </div>

      {/* Warnings */}
      {(result.warnings.callImmediately.length > 0 || result.warnings.callSoon.length > 0) && (
        <div className="bg-red-50 rounded-xl p-6 border border-red-100 card-break-inside-avoid">
            <h3 className="text-red-900 font-bold flex items-center gap-2 mb-4">
                <span className="text-xl">⚠️</span> When To Call Your Doctor
            </h3>
            
            <div className="space-y-4">
                {result.warnings.callImmediately.length > 0 && (
                    <div className="bg-white p-4 rounded-lg border-l-4 border-red-500 shadow-sm">
                        <h4 className="text-red-700 font-bold text-sm uppercase mb-2">Call Immediately or Go To ER</h4>
                        <ul className="list-disc list-inside text-slate-700 text-sm space-y-1">
                            {result.warnings.callImmediately.map((w, i) => <li key={i}>{w}</li>)}
                        </ul>
                    </div>
                )}
                
                 {result.warnings.callSoon.length > 0 && (
                    <div className="bg-white p-4 rounded-lg border-l-4 border-amber-500 shadow-sm">
                        <h4 className="text-amber-700 font-bold text-sm uppercase mb-2">Call Within 24 Hours</h4>
                        <ul className="list-disc list-inside text-slate-700 text-sm space-y-1">
                            {result.warnings.callSoon.map((w, i) => <li key={i}>{w}</li>)}
                        </ul>
                    </div>
                )}
            </div>
        </div>
      )}

      {/* Questions */}
      <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6 card-break-inside-avoid">
         <div className="flex justify-between items-center mb-4">
             <h3 className="text-slate-800 font-bold flex items-center gap-2">
                <span className="text-xl">❓</span> Questions For Your Doctor
            </h3>
            <button className="text-xs text-blue-600 font-medium hover:underline no-print">Print List</button>
         </div>
         <ul className="space-y-3">
            {result.questions.map((q, i) => (
                <li key={i} className="flex gap-3 bg-slate-50 p-3 rounded-lg border border-slate-100">
                    <span className="text-slate-300 font-bold">{i+1}</span>
                    <span className="text-slate-700 italic">"{q}"</span>
                </li>
            ))}
         </ul>
      </div>
    </div>
  );
};

export default ActionPanel;
