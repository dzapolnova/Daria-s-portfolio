
import React, { useState } from 'react';
import { Eye, FileText, Terminal, Loader2, AlertCircle, Pipette, X, ChevronRight } from 'lucide-react';
import { GenerationState } from '../types';

interface EditorProps {
  onGenerate: (prompt: string, colors: { primary: string; accent: string }) => void;
  onColorChange: (colors: { primary: string; accent: string }) => void;
  state: GenerationState;
  onClose: () => void;
}

const Editor: React.FC<EditorProps> = ({ onGenerate, state, onClose }) => {
  const [prompt, setPrompt] = useState('');
  const primaryColor = '#FF0000';
  const accentColor = '#000000';

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (prompt.trim()) {
      onGenerate(prompt, { primary: primaryColor, accent: accentColor });
    }
  };

  return (
    <div className="w-[360px] bg-black/95 backdrop-blur-xl border border-white/10 shadow-[0_30px_60px_rgba(0,0,0,0.5)] flex flex-col overflow-hidden">
      {/* Console Header */}
      <div className="px-6 py-4 border-b border-white/10 flex items-center justify-between bg-white/5">
        <div className="flex items-center gap-3">
          <Terminal className="w-4 h-4 text-red-500" />
          <h2 className="unbounded text-[10px] font-black uppercase tracking-[0.3em] text-white">Identity_Console</h2>
        </div>
        <button 
          onClick={onClose}
          className="p-1 hover:bg-white/10 transition-colors text-white/50 hover:text-white"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      <div className="p-6 space-y-8">
        <div className="space-y-2">
          <p className="text-[10px] font-bold uppercase tracking-widest text-white/40 leading-relaxed">
            Architect your digital dossier by defining the narrative intent.
          </p>
          <div className="h-[1px] w-full bg-gradient-to-r from-red-500/50 to-transparent"></div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <label className="text-[9px] font-black uppercase tracking-[0.5em] text-white/40 flex items-center gap-2">
                <FileText className="w-3 h-3" />
                Dossier_Brief
              </label>
              <span className="text-[8px] font-mono text-white/20">SYSTEM_READY</span>
            </div>
            <textarea
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              placeholder="E.G., AVANT-GARDE MARKETING ARCHIVE..."
              className="w-full h-48 p-4 bg-white/5 border border-white/10 rounded-none text-white focus:border-red-500/50 focus:bg-white/10 transition-all outline-none resize-none text-[11px] font-bold uppercase tracking-wider leading-relaxed placeholder:text-white/10"
              disabled={state.isGenerating}
            />
          </div>

          <button
            type="submit"
            disabled={state.isGenerating || !prompt.trim()}
            className="w-full group relative overflow-hidden py-4 rounded-none font-black uppercase tracking-[0.4em] text-[10px] flex items-center justify-center gap-3 transition-all duration-500"
            style={{ 
              backgroundColor: state.isGenerating ? 'rgba(255,255,255,0.05)' : '#FF0000',
              color: '#FFF'
            }}
          >
            {state.isGenerating ? (
              <>
                <Loader2 className="w-3 h-3 animate-spin" />
                TRANSMITTING
              </>
            ) : (
              <>
                <span className="relative z-10">INITIALIZE_ENGINE</span>
                <ChevronRight className="w-3 h-3 relative z-10 transition-transform group-hover:translate-x-1" />
              </>
            )}
          </button>
        </form>

        {state.error && (
          <div className="p-4 bg-red-950/20 border border-red-500/50 text-red-500 text-[9px] font-black uppercase tracking-widest flex gap-3 animate-pulse">
            <AlertCircle className="w-4 h-4 shrink-0" />
            <p>{state.error}</p>
          </div>
        )}
      </div>

      <div className="px-6 py-4 bg-white/5 border-t border-white/10 flex items-center justify-between">
        <div className="flex items-center gap-2 text-[8px] text-white/30 font-black uppercase tracking-widest">
          <Pipette className="w-2 h-2" />
          Build_v6.5
        </div>
        <div className="flex gap-1">
          <div className="w-1 h-1 bg-red-500 rounded-full"></div>
          <div className="w-1 h-1 bg-white/20 rounded-full"></div>
          <div className="w-1 h-1 bg-white/20 rounded-full"></div>
        </div>
      </div>
    </div>
  );
};

export default Editor;
