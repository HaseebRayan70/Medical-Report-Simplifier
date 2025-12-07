import React, { useRef, useState } from 'react';
import { TEMPLATES } from '../constants';
import { Attachment } from '../types';

interface InputSectionProps {
  text: string;
  setText: (text: string) => void;
  attachment: Attachment | null;
  setAttachment: (att: Attachment | null) => void;
  onAnalyze: () => void;
  isLoading: boolean;
}

const InputSection: React.FC<InputSectionProps> = ({ text, setText, attachment, setAttachment, onAnalyze, isLoading }) => {
  const [dragActive, setDragActive] = useState(false);
  const [showTemplates, setShowTemplates] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFiles(e.dataTransfer.files[0]);
    }
  };

  const onFileInputClick = (e: React.MouseEvent<HTMLInputElement>) => {
    // Reset value to allow selecting the same file again if user cleared it
    (e.target as HTMLInputElement).value = '';
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    e.preventDefault();
    if (e.target.files && e.target.files[0]) {
      handleFiles(e.target.files[0]);
    }
  };

  // Helper to determine mime type if browser doesn't provide it
  const getMimeType = (file: File) => {
    if (file.type) return file.type;
    const ext = file.name.split('.').pop()?.toLowerCase();
    if (ext === 'pdf') return 'application/pdf';
    if (ext === 'jpg' || ext === 'jpeg') return 'image/jpeg';
    if (ext === 'png') return 'image/png';
    if (ext === 'webp') return 'image/webp';
    if (ext === 'txt') return 'text/plain';
    return ''; // Unknown
  };

  const handleFiles = (file: File) => {
    const mimeType = getMimeType(file);
    const validImageTypes = ['image/jpeg', 'image/png', 'image/jpg', 'image/webp'];
    const validDocTypes = ['application/pdf'];
    const validTextTypes = ['text/plain'];

    // Check against valid types (checking extensions/mime)
    const isImage = validImageTypes.includes(mimeType) || /\.(jpg|jpeg|png|webp)$/i.test(file.name);
    const isPdf = validDocTypes.includes(mimeType) || /\.pdf$/i.test(file.name);
    const isText = validTextTypes.includes(mimeType) || /\.txt$/i.test(file.name);

    if (isText) {
      // Handle Text File
      const reader = new FileReader();
      reader.onload = (e) => {
          if (e.target?.result) setText(e.target.result as string);
      };
      reader.readAsText(file);
      setAttachment(null); // Clear previous attachment if loading text
    } else if (isImage || isPdf) {
      // Handle Image or PDF
      const reader = new FileReader();
      reader.onload = (e) => {
          if (e.target?.result) {
              const result = e.target.result as string;
              // Remove data URL prefix (e.g., "data:image/jpeg;base64,")
              const base64Data = result.split(',')[1];
              setAttachment({
                  data: base64Data,
                  mimeType: mimeType || (isPdf ? 'application/pdf' : 'image/jpeg'), // Fallback
                  name: file.name
              });
              // Note: We don't clear text here; user might want to add context to the file
          }
      };
      reader.readAsDataURL(file);
    } else {
      alert("Unsupported file type. Please upload a PDF, Image (JPG/PNG), or Text file.");
    }
  };

  const wordCount = text.trim().split(/\s+/).filter(Boolean).length;
  const isReady = text.length >= 10 || attachment !== null;

  return (
    <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6 mb-8 card-break-inside-avoid relative z-10">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-4 gap-4">
        <h2 className="text-xl font-bold text-slate-800 flex items-center gap-2">
          <span className="bg-emerald-100 text-emerald-600 p-2 rounded-lg text-lg">📝</span>
          Input Medical Report
        </h2>
        
        <div className="relative">
          <button 
            onClick={() => setShowTemplates(!showTemplates)}
            className="text-sm font-medium text-slate-600 bg-slate-100 hover:bg-slate-200 px-4 py-2 rounded-lg transition-colors flex items-center gap-2 relative z-[60]"
          >
            📊 Load Example
            <span className="text-xs">{showTemplates ? '▲' : '▼'}</span>
          </button>
          
          {showTemplates && (
            <div className="absolute right-0 mt-2 w-64 bg-white rounded-lg shadow-xl border border-slate-100 z-[60] overflow-hidden animate-[fadeIn_0.1s_ease-out]">
                {TEMPLATES.map(t => (
                <button 
                    key={t.id}
                    onClick={() => {
                        setText(t.content);
                        setAttachment(null);
                        setShowTemplates(false);
                    }}
                    className="w-full text-left px-4 py-3 text-sm text-slate-700 hover:bg-emerald-50 hover:text-emerald-700 transition-colors border-b border-slate-50 last:border-0"
                >
                    {t.name}
                </button>
                ))}
            </div>
          )}
          {showTemplates && (
              <div className="fixed inset-0 z-[50]" onClick={() => setShowTemplates(false)}></div>
          )}
        </div>
      </div>

      <div 
        className={`relative border-2 border-dashed rounded-xl transition-all duration-200 ${
          dragActive ? 'border-emerald-500 bg-emerald-50' : 'border-slate-300 bg-slate-50'
        }`}
        onDragEnter={handleDrag}
        onDragLeave={handleDrag}
        onDragOver={handleDrag}
        onDrop={handleDrop}
      >
        <textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Paste your medical report here..."
          className="w-full h-64 p-4 bg-transparent resize-y focus:outline-none focus:ring-2 focus:ring-emerald-500 rounded-xl font-mono text-sm leading-relaxed"
        />
        
        {text.length === 0 && !attachment && (
          <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none text-slate-400 p-6 text-center">
            <svg className="w-12 h-12 mb-3 opacity-50" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" /></svg>
            <p className="text-sm font-medium">Drag & Drop file or Paste text</p>
            <p className="text-xs mt-1 text-slate-400">Supported: PDF, JPG, PNG, TXT (Max 10MB)</p>
          </div>
        )}

        {/* Attachment Indicator Overlay */}
        {attachment && (
             <div className="absolute bottom-4 left-4 right-4 bg-white border border-emerald-200 rounded-lg p-3 shadow-sm flex items-center justify-between animate-[fadeIn_0.2s_ease-out]">
                <div className="flex items-center gap-3 overflow-hidden">
                    <div className="bg-emerald-100 p-2 rounded text-emerald-600">
                        {attachment.mimeType.includes('pdf') ? '📄' : '🖼️'}
                    </div>
                    <div className="min-w-0">
                        <p className="text-sm font-bold text-slate-800 truncate">{attachment.name}</p>
                        <p className="text-xs text-slate-500">File attached</p>
                    </div>
                </div>
                <button 
                    onClick={() => setAttachment(null)}
                    className="text-slate-400 hover:text-red-500 p-1 rounded-full hover:bg-red-50 transition-colors"
                    title="Remove file"
                >
                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
                </button>
             </div>
        )}
      </div>

      <div className="flex flex-col sm:flex-row justify-between items-center mt-4 gap-4">
        <div className="flex items-center gap-4 text-xs text-slate-500 font-medium">
          {!attachment && <span>{text.length.toLocaleString()} chars</span>}
          {isReady && <span className="text-emerald-600 flex items-center gap-1">✓ Ready to process</span>}
        </div>

        <div className="flex gap-3 w-full sm:w-auto">
             <input
                ref={fileInputRef}
                type="file"
                className="hidden"
                accept=".txt,.pdf,.jpg,.jpeg,.png,.webp"
                onClick={onFileInputClick}
                onChange={handleChange}
            />
            <button 
                onClick={() => fileInputRef.current?.click()}
                className="flex-1 sm:flex-none px-4 py-2.5 text-slate-700 bg-white border border-slate-300 hover:bg-slate-50 rounded-lg font-medium transition-colors text-sm"
            >
                {attachment ? '📁 Change File' : '📁 Upload File'}
            </button>
            <button 
                onClick={onAnalyze}
                disabled={isLoading || !isReady}
                className={`flex-1 sm:flex-none px-6 py-2.5 text-white rounded-lg font-medium transition-all shadow-sm flex items-center justify-center gap-2 ${
                    isLoading || !isReady
                    ? 'bg-slate-300 cursor-not-allowed' 
                    : 'bg-emerald-600 hover:bg-emerald-700 hover:shadow-md active:transform active:scale-95'
                }`}
            >
                {isLoading ? (
                    <>
                    <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" fill="none" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path></svg>
                    Translating...
                    </>
                ) : (
                    <>✨ Simplify Report</>
                )}
            </button>
        </div>
      </div>
    </div>
  );
};

export default InputSection;