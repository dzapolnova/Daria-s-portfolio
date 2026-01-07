import React, { useEffect, useRef } from 'react';
import { WebsiteData, ThemeMode } from '../types';
import SectionRenderer from './SectionRenderer';
import { Sun, Moon } from 'lucide-react';

interface PreviewProps {
  data: WebsiteData | null;
  currentColors: { primary: string; accent: string };
  isGenerating: boolean;
  theme: ThemeMode;
  onThemeToggle: () => void;
}

const Preview: React.FC<PreviewProps> = ({ data, currentColors, isGenerating, theme, onThemeToggle }) => {
  const isDark = theme === 'dark';
  const observerRef = useRef<IntersectionObserver | null>(null);

  const primaryColor = data?.primaryColor || currentColors.primary;

  // Dynamic Favicon Update
  useEffect(() => {
    const favicon = document.getElementById('favicon') as HTMLLinkElement;
    if (favicon) {
      const svg = `<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'>
        <path d='M50 10 L90 50 L50 90 L10 50 Z' fill='${primaryColor}' />
        <text x='50' y='62' fill='white' font-family='sans-serif' font-weight='900' font-size='32' text-anchor='middle'>DZ</text>
      </svg>`;
      favicon.href = `data:image/svg+xml;base64,${btoa(svg)}`;
    }
  }, [primaryColor]);

  useEffect(() => {
    observerRef.current = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
        }
      });
    }, { threshold: 0.1 });

    const sections = document.querySelectorAll('.section-reveal');
    sections.forEach(s => observerRef.current?.observe(s));

    return () => observerRef.current?.disconnect();
  }, [data]);
  
  // Base colors derived from the theme
  const bgColor = isDark ? '#000000' : '#e5e5e5';
  const textColor = isDark ? '#FFFFFF' : '#1A1A1A';
  
  // Name color is now Primary (Red) as requested
  const nameColor = primaryColor;
  const auraColor = primaryColor;
  const blobColor = primaryColor;

  // Vignette CSS variables for theme switching
  const vignetteStyles = isDark ? {
    '--v-start': '#121212',
    '--v-mid': '#0a0a0a',
    '--v-end': '#000000'
  } : {
    '--v-start': '#ffffff',
    '--v-mid': '#f0f0f0',
    '--v-end': '#e5e5e5'
  };

  return (
    <div 
      className="w-full h-screen overflow-y-auto scroll-smooth custom-scrollbar relative transition-all duration-700"
      style={{ 
        backgroundColor: bgColor,
        color: textColor,
        '--primary': primaryColor 
      } as any}
    >
      {/* Floating Theme Toggle (HUD) */}
      <button 
        onClick={onThemeToggle} 
        className="fixed top-6 right-6 z-[100] p-3 bg-black/50 backdrop-blur-md border border-white/20 rounded-full transition-all hover:scale-110 shadow-xl"
        style={{ color: '#FFF' }}
      >
        {isDark ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
      </button>

      {!data ? (
        <div 
          className="min-h-screen flex flex-col items-center justify-center p-12 transition-all duration-700 vignette-bg text-center relative overflow-hidden"
          style={vignetteStyles as any}
        >
          <div className="absolute spray-blob w-[500px] h-[500px] -top-20 -left-20 opacity-30" style={{ backgroundColor: blobColor }}></div>
          <div className="absolute spray-blob w-[450px] h-[450px] bottom-0 right-0 opacity-20" style={{ backgroundColor: blobColor }}></div>

          {/* Diamond DZ Logo */}
          <div 
            className="w-20 h-20 flex items-center justify-center mb-14 rotate-45 shadow-[0_15px_45px_rgba(0,0,0,0.15)] group relative z-10"
            style={{ backgroundColor: primaryColor }}
          >
            <span className="unbounded text-3xl font-black text-white -rotate-45">DZ</span>
          </div>
          
          <div className="relative mb-14 group cursor-default z-10">
            <h1 
              className="unbounded text-7xl md:text-[12vw] font-black uppercase tracking-tighter spray-text select-none italic"
              style={{ 
                '--aura-color': auraColor, 
                '--spray-color': nameColor 
              } as any}
            >
              Daria Zapolnova
            </h1>
          </div>

          {/* Technical Info Box - HIGH VISIBILITY UPGRADE */}
          <div className="screenshot-box flex flex-col items-center gap-4 z-10 shadow-[0_20px_50px_rgba(0,0,0,0.2)] border-black" style={{ backgroundColor: '#F5F5F5' }}>
             <span className="text-[12px] font-black uppercase tracking-[0.8em] pb-2 border-b-2 border-black/10" style={{ color: '#1A1A1A' }}>
               Editorial Media Engine
             </span>
             
             <div className="flex items-center gap-6 text-[15px] font-black uppercase tracking-[0.4em]">
               <span className="w-2 h-2 rounded-full" style={{ backgroundColor: primaryColor }}></span>
               <span style={{ color: '#1A1A1A' }}>Junior Marketing Media Specialist</span>
               <span className="w-2 h-2 rounded-full" style={{ backgroundColor: primaryColor }}></span>
             </div>
             
             <span className="text-[11px] font-black uppercase tracking-[0.8em] border-t border-black/5 pt-4" style={{ color: '#1A1A1A', opacity: 0.9 }}>
               Edition v6.5 // ARCHIVE_ACCESS
             </span>
          </div>
        </div>
      ) : (
        <>
          <header className="px-10 py-6 flex items-center justify-between z-50 border-b backdrop-blur-2xl" style={{ borderColor: `${textColor}11` }}>
            <div className="flex items-center gap-6">
               <span className="unbounded text-xl font-black uppercase tracking-tighter italic hover:skew-x-[-8deg] transition-all cursor-pointer">
                 D.Zapolnova
               </span>
            </div>
            
            <nav className="hidden lg:flex items-center gap-12 mr-20">
              {data.navigationLinks.map((link, i) => (
                <a 
                  key={i} 
                  href="#" 
                  className="text-[10px] font-black uppercase tracking-[0.7em] opacity-40 hover:opacity-100 transition-all"
                  onMouseEnter={(e) => (e.currentTarget.style.color = primaryColor)}
                  onMouseLeave={(e) => (e.currentTarget.style.color = textColor)}
                >
                  {link}
                </a>
              ))}
            </nav>
          </header>

          <main>
            {data.sections.map((section) => (
              <div key={section.id} className="section-reveal">
                <SectionRenderer 
                  section={section} 
                  primaryColor={primaryColor} 
                  textColor={textColor}
                  theme={theme}
                  backgroundColor={bgColor}
                />
              </div>
            ))}
          </main>

          <footer 
            className="p-20 md:p-32 border-t-4 border-current relative overflow-hidden"
            style={{ backgroundColor: isDark ? '#000000' : '#111111', color: '#FFFFFF', borderColor: textColor }}
          >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-24 items-end relative z-10">
              <div>
                <span 
                  className="unbounded text-7xl md:text-9xl font-black uppercase tracking-tighter leading-none block mb-10 transition-all duration-700 cursor-default select-none"
                  onMouseEnter={(e) => (e.currentTarget.style.color = primaryColor)}
                  onMouseLeave={(e) => (e.currentTarget.style.color = '#FFFFFF')}
                  style={{ color: nameColor }}
                >
                  Daria<br />Zapolnova
                </span>
                <p className="text-[10px] font-black uppercase tracking-[0.8em] opacity-30 border-l-4 pl-8" style={{ borderColor: primaryColor }}>
                  Junior Marketing Media Specialist // DOSSIER 25
                </p>
              </div>
              
              <div className="flex flex-col items-end gap-16">
                 <div className="flex gap-12 text-[10px] font-black uppercase tracking-[0.5em] opacity-30">
                    <a href="#" className="hover:opacity-100 transition-opacity">IG</a>
                    <a href="#" className="hover:opacity-100 transition-opacity">LI</a>
                 </div>
                 <div 
                   className="group px-12 py-6 unbounded text-4xl font-black uppercase tracking-tighter italic hover:scale-105 transition-all cursor-pointer relative"
                   style={{ backgroundColor: primaryColor, color: '#000' }}
                 >
                    <span className="relative z-10">CONNECT+</span>
                 </div>
              </div>
            </div>
          </footer>
        </>
      )}
    </div>
  );
};

export default Preview;