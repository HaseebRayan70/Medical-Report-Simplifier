import React from 'react';
import { LiteracyLevel } from '../types';

interface LevelSelectorProps {
  level: LiteracyLevel;
  setLevel: (level: LiteracyLevel) => void;
}

const LevelSelector: React.FC<LevelSelectorProps> = ({ level, setLevel }) => {
  const options = [
    {
      id: LiteracyLevel.New,
      emoji: "🌱",
      title: "New to medical terms",
      desc: "Simple words, full explanations.",
      color: "border-emerald-500 bg-emerald-50 text-emerald-900"
    },
    {
      id: LiteracyLevel.Some,
      emoji: "📚",
      title: "Some knowledge",
      desc: "Balanced details and definitions.",
      color: "border-blue-500 bg-blue-50 text-blue-900"
    },
    {
      id: LiteracyLevel.Familiar,
      emoji: "🎓",
      title: "Familiar with terms",
      desc: "Concise, professional summary.",
      color: "border-purple-500 bg-purple-50 text-purple-900"
    }
  ];

  return (
    <div className="bg-white rounded-xl p-6 shadow-sm border border-slate-200 mb-8 card-break-inside-avoid">
        <div className="flex justify-between items-center mb-4">
            <h3 className="text-sm font-bold text-slate-500 uppercase tracking-wider">Select Health Literacy Level</h3>
            <div className="group relative cursor-help">
                <span className="text-slate-400">What is this? ⓘ</span>
                <div className="absolute right-0 bottom-full mb-2 w-64 p-3 bg-slate-800 text-slate-100 text-xs rounded-lg hidden group-hover:block z-10 shadow-lg">
                    Choose how simple you want the explanations to be. You can change this later to adjust the results.
                </div>
            </div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {options.map((opt) => (
                <button
                    key={opt.id}
                    onClick={() => setLevel(opt.id)}
                    className={`relative p-4 rounded-xl border-2 text-left transition-all duration-200 hover:shadow-md flex flex-col gap-1 ${
                        level === opt.id 
                        ? opt.color
                        : 'border-slate-100 bg-white text-slate-600 hover:border-slate-300'
                    }`}
                >
                    <div className="flex items-center justify-between w-full">
                        <span className="text-2xl">{opt.emoji}</span>
                        {level === opt.id && (
                            <span className="h-5 w-5 rounded-full bg-current flex items-center justify-center">
                                <svg className="w-3 h-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="3"><path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" /></svg>
                            </span>
                        )}
                    </div>
                    <span className="font-bold text-base mt-2">{opt.title}</span>
                    <span className="text-xs opacity-80">{opt.desc}</span>
                </button>
            ))}
        </div>
    </div>
  );
};

export default LevelSelector;
