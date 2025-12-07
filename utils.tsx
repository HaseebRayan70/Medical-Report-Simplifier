import React from 'react';
import { GLOSSARY_DATA } from './constants';
import { GlossaryItem } from './types';

// Helper to escape regex characters
function escapeRegExp(string: string) {
  return string.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

// Tooltip Component
const Tooltip: React.FC<{ term: string; definition: string; icon?: string; children: React.ReactNode }> = ({ term, definition, icon, children }) => {
  const [isVisible, setIsVisible] = React.useState(false);

  return (
    <span 
      className="relative inline-block cursor-help border-b-2 border-dotted border-emerald-500 text-emerald-800 font-medium"
      onMouseEnter={() => setIsVisible(true)}
      onMouseLeave={() => setIsVisible(false)}
      onClick={() => setIsVisible(!isVisible)} // Mobile tap
      role="button"
      tabIndex={0}
      aria-label={`Definition for ${term}`}
    >
      {children}
      {isVisible && (
        <div className="absolute z-50 bottom-full left-1/2 transform -translate-x-1/2 mb-2 w-64 bg-slate-900 text-white text-sm rounded-lg p-3 shadow-xl pointer-events-none transition-opacity duration-200">
          <div className="font-bold border-b border-slate-700 pb-1 mb-2 flex items-center gap-2">
             <span>{icon || 'ℹ️'}</span> {term}
          </div>
          <p className="leading-relaxed text-slate-200">{definition}</p>
          <div className="absolute bottom-[-6px] left-1/2 transform -translate-x-1/2 w-3 h-3 bg-slate-900 rotate-45"></div>
        </div>
      )}
    </span>
  );
};

// Main function to process text and inject tooltips
export const processTextWithTooltips = (text: string): React.ReactNode[] => {
  if (!text) return [];

  // Sort glossary by length (descending) to match longest phrases first
  // e.g. match "Chronic Kidney Disease" before "Kidney"
  const sortedGlossary = [...GLOSSARY_DATA].sort((a, b) => b.term.length - a.term.length);
  
  // Create a giant regex OR pattern
  const pattern = new RegExp(`\\b(${sortedGlossary.map(g => escapeRegExp(g.term)).join('|')})\\b`, 'gi');

  const parts = text.split(pattern);
  
  return parts.map((part, index) => {
    const glossaryMatch = sortedGlossary.find(g => g.term.toLowerCase() === part.toLowerCase());
    
    if (glossaryMatch) {
      return (
        <Tooltip 
          key={index} 
          term={glossaryMatch.term} 
          definition={glossaryMatch.definition}
          icon={glossaryMatch.icon}
        >
          {part}
        </Tooltip>
      );
    }
    return <span key={index}>{part}</span>;
  });
};

export const calculateReadingTime = (text: string): number => {
  const wpm = 200;
  const words = text.trim().split(/\s+/).length;
  return Math.ceil(words / wpm);
};
