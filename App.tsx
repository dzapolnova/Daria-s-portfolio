
import React, { useState, useCallback } from 'react';
import Editor from './components/Editor';
import Preview from './components/Preview';
import { WebsiteData, GenerationState, ThemeMode } from './types';
import { generateWebsite } from './services/geminiService';
import { Command } from 'lucide-react';

const App: React.FC = () => {
  const [siteData, setSiteData] = useState<WebsiteData | null>(null);
  const [theme, setTheme] = useState<ThemeMode>('dark');
  const [isEditorVisible, setIsEditorVisible] = useState(true);
  const [currentColors, setCurrentColors] = useState({ primary: '#FF0000', accent: '#000000' });
  const [generationState, setGenerationState] = useState<GenerationState>({
    isGenerating: false,
    error: null,
    progress: 'Idle'
  });

  const handleColorChange = useCallback((colors: { primary: string; accent: string }) => {
    setCurrentColors(colors);
  }, []);

  const handleGenerate = useCallback(async (prompt: string, colors: { primary: string; accent: string }) => {
    setGenerationState({
      isGenerating: true,
      error: null,
      progress: 'Mapping Identity...'
    });

    try {
      setGenerationState(prev => ({ ...prev, progress: 'Building Dossier...' }));
      const data = await generateWebsite(prompt, colors);
      
      setGenerationState(prev => ({ ...prev, progress: 'Final Polishing...' }));
      await new Promise(r => setTimeout(r, 1000));
      
      setSiteData(data);
      setGenerationState({
        isGenerating: false,
        error: null,
        progress: 'Transmission Complete'
      });
    } catch (err: any) {
      console.error('Generation error:', err);
      setGenerationState({
        isGenerating: false,
        error: err.message || 'An unexpected error occurred. Please try again.',
        progress: 'Failed'
      });
    }
  }, []);

  const toggleTheme = useCallback(() => {
    setTheme(prev => prev === 'dark' ? 'light' : 'dark');
  }, []);

  return (
    <div className={`relative h-screen w-full overflow-hidden transition-colors duration-700 ${theme === 'dark' ? 'bg-black' : 'bg-[#e5e5e5]'}`}>
      {/* Main Preview Area (Base Layer) */}
      <Preview 
        data={siteData} 
        currentColors={currentColors}
        isGenerating={generationState.isGenerating} 
        theme={theme}
        onThemeToggle={toggleTheme}
      />
      
      {/* Floating Editor Console */}
      <div className={`absolute top-6 left-6 z-[100] transition-all duration-500 transform ${isEditorVisible ? 'translate-x-0 opacity-100' : '-translate-x-full opacity-0 pointer-events-none'}`}>
        <Editor 
          onGenerate={handleGenerate} 
          onColorChange={handleColorChange}
          state={generationState} 
          onClose={() => setIsEditorVisible(false)}
        />
      </div>

      {/* Editor Toggle HUD */}
      {!isEditorVisible && (
        <button
          onClick={() => setIsEditorVisible(true)}
          className="absolute top-6 left-6 z-[101] p-4 bg-black text-white border border-white/20 hover:border-white transition-all shadow-2xl flex items-center gap-3"
        >
          <Command className="w-5 h-5" />
          <span className="unbounded text-[10px] font-black uppercase tracking-[0.2em]">Open Console</span>
        </button>
      )}

      {/* Generation Status HUD */}
      {generationState.isGenerating && (
        <div className="absolute bottom-6 left-6 z-[101] bg-black/90 backdrop-blur-md px-6 py-3 border border-red-500/50 shadow-[0_0_20px_rgba(255,0,0,0.15)] flex items-center gap-4">
          <div className="w-2 h-2 bg-red-500 animate-ping rounded-full"></div>
          <span className="unbounded text-[10px] text-white font-black uppercase tracking-[0.4em]">
            {generationState.progress}
          </span>
        </div>
      )}
    </div>
  );
};

export default App;
