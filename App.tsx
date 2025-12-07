import React, { useState } from 'react';
import InputSection from './components/InputSection';
import LevelSelector from './components/LevelSelector';
import ResultCards from './components/ResultCards';
import ActionPanel from './components/ActionPanel';
import GlossaryModal from './components/GlossaryModal';
import { AnalysisResult, LiteracyLevel, Attachment } from './types';
import { analyzeMedicalText } from './services/geminiService';

function App() {
  const [text, setText] = useState('');
  const [attachment, setAttachment] = useState<Attachment | null>(null);
  const [level, setLevel] = useState<LiteracyLevel>(LiteracyLevel.Some);
  const [result, setResult] = useState<AnalysisResult | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [showGlossary, setShowGlossary] = useState(false);
  const [viewMode, setViewMode] = useState<'simplified' | 'original'>('simplified');

  const handleAnalyze = async () => {
    setIsLoading(true);
    setResult(null);
    try {
      const data = await analyzeMedicalText(text, attachment, level);
      setResult(data);
      setViewMode('simplified');
      // Scroll to results
      setTimeout(() => {
        document.getElementById('results-area')?.scrollIntoView({ behavior: 'smooth' });
      }, 100);
    } catch (err) {
      alert("Something went wrong. Please check your input and try again.");
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="min-h-screen pb-20">
      {/* Header */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-40 bg-opacity-90 backdrop-blur-sm no-print">
        <div className="max-w-5xl mx-auto px-4 py-4 flex justify-between items-center">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-emerald-500 to-teal-600 rounded-lg flex items-center justify-center text-white text-xl font-bold shadow-md">
              M
            </div>
            <div>
              <h1 className="font-bold text-slate-800 leading-none">Medical Report Simplifier</h1>
              <p className="text-xs text-slate-500 mt-1">Patient-Friendly Translator</p>
            </div>
          </div>
          <button 
            onClick={() => setShowGlossary(true)}
            className="text-slate-600 hover:text-emerald-600 font-medium text-sm flex items-center gap-2 transition-colors"
          >
            <span className="text-lg">📚</span> <span className="hidden sm:inline">Glossary</span>
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-5xl mx-auto px-4 py-8">
        
        {/* Input Area */}
        <section className="no-print">
          <div className="mb-6 text-center max-w-2xl mx-auto">
            <h2 className="text-3xl font-bold text-slate-900 mb-3">Understand Your Health</h2>
            <p className="text-slate-600">Paste your medical report, lab results, or upload a document (PDF, Image) below to get a clear, easy-to-read explanation.</p>
          </div>
          
          <InputSection 
            text={text} 
            setText={setText}
            attachment={attachment}
            setAttachment={setAttachment}
            onAnalyze={handleAnalyze} 
            isLoading={isLoading} 
          />

          <LevelSelector level={level} setLevel={setLevel} />
        </section>

        {/* Results Area */}
        {result && (
          <section id="results-area" className="animate-[fadeIn_0.5s_ease-out]">
            <div className="flex flex-col sm:flex-row justify-between items-center mb-6 gap-4 no-print">
              <div className="flex bg-slate-100 p-1 rounded-lg">
                <button 
                  onClick={() => setViewMode('simplified')}
                  className={`px-4 py-2 rounded-md text-sm font-medium transition-all ${viewMode === 'simplified' ? 'bg-white text-emerald-700 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
                >
                  ✨ Simplified View
                </button>
                <button 
                  onClick={() => setViewMode('original')}
                  className={`px-4 py-2 rounded-md text-sm font-medium transition-all ${viewMode === 'original' ? 'bg-white text-emerald-700 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
                >
                  📄 Original Document
                </button>
              </div>

              <div className="flex items-center gap-3">
                 <div className="hidden md:flex items-center gap-3 px-4 py-2 bg-white rounded-lg border border-slate-200 text-xs text-slate-500">
                    <span>Reading Time:</span>
                    <span className="font-bold text-red-400 line-through decoration-red-400">{result.readingTimeOriginal} min</span>
                    <span className="text-slate-300">→</span>
                    <span className="font-bold text-emerald-600">{result.readingTimeSimplified} min</span>
                 </div>
                 <button onClick={handlePrint} className="p-2 text-slate-500 hover:bg-slate-100 rounded-lg transition-colors" title="Print Report">
                    🖨️
                 </button>
              </div>
            </div>

            {viewMode === 'original' ? (
              <div className="bg-white p-8 rounded-xl border border-slate-200 shadow-sm text-slate-700">
                {attachment ? (
                   <div className="flex flex-col items-center justify-center p-12 text-center">
                      <div className="text-4xl mb-4">
                         {attachment.mimeType.includes('pdf') ? '📄' : '🖼️'}
                      </div>
                      <p className="font-bold text-lg mb-2">{attachment.name}</p>
                      <p className="text-slate-500 mb-6">Original file attached for analysis.</p>
                      {text && (
                          <div className="w-full text-left mt-6 pt-6 border-t border-slate-100">
                             <p className="font-bold text-sm text-slate-500 mb-2">Additional Notes:</p>
                             <p className="font-mono text-sm whitespace-pre-wrap">{text}</p>
                          </div>
                      )}
                   </div>
                ) : (
                    <div className="font-mono text-sm leading-relaxed whitespace-pre-wrap">
                        {text}
                    </div>
                )}
              </div>
            ) : (
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Left Column: Report Breakdown */}
                <div className="lg:col-span-2 space-y-8">
                    <ResultCards result={result} />
                </div>

                {/* Right Column: Actions & Summary */}
                <div className="lg:col-span-1">
                    <div className="sticky top-24">
                        <ActionPanel result={result} />
                    </div>
                </div>
              </div>
            )}
            
            {/* Disclaimer Footer */}
             <div className="mt-12 pt-8 border-t border-slate-200 text-center text-slate-400 text-xs space-y-2 no-print">
                <p>⚠️ This tool uses AI to simplify medical text. It may contain errors.</p>
                <p>Always consult your doctor for professional medical advice. Do not make health decisions based solely on this app.</p>
                <p>Data is processed securely but avoid pasting highly sensitive personal identifiers (SSN, Phone Numbers).</p>
            </div>
          </section>
        )}
      </main>

      <GlossaryModal isOpen={showGlossary} onClose={() => setShowGlossary(false)} />
    </div>
  );
}

export default App;