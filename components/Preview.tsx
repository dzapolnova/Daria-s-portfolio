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

  useEffect(() => {
    observerRef.current = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
        }
      });
    }, { threshold: 0.1 });

    const revealItems = document.querySelectorAll('.reveal-item, .reveal-clip');
    revealItems.forEach(i => observerRef.current?.observe(i));

    return () => observerRef.current?.disconnect();
  }, [data]);
  
  const bgColor = isDark ? '#000000' : '#F0F0F0';
  const textColor = isDark ? '#FFFFFF' : '#000000';

  return (
    <div 
      className="w-full h-screen overflow-y-auto scroll-smooth custom-scrollbar relative transition-colors duration-1000"
      style={{ 
        backgroundColor: bgColor,
        color: textColor,
        '--primary': primaryColor 
      } as any}
    >
      <button 
        onClick={onThemeToggle} 
        className="fixed bottom-12 right-12 z-[100] p-5 bg-black text-white border-2 border-white hover:bg-white hover:text-black transition-all shadow-[12px_12px_0_rgba(0,0,0,0.2)]"
      >
        {isDark ? <Sun className="w-6 h-6" /> : <Moon className="w-6 h-6" />}
      </button>

      {!data ? (
        <div className="min-h-screen flex flex-col items-center justify-center p-12 text-center relative overflow-hidden grid-bg">
          <div className="absolute w-[600px] h-[600px] opacity-[0.05] rounded-full blur-[100px]" style={{ backgroundColor: primaryColor }}></div>
          <div className="reveal-item visible w-24 h-24 flex items-center justify-center mb-20 rotate-45 border-4 border-black bg-white shadow-[15px_15px_0_#000] relative z-10">
            <span className="unbounded text-4xl font-black text-black -rotate-45">DZ</span>
          </div>
          <div className="relative mb-16 z-10">
            <h1 className="reveal-clip visible unbounded text-7xl md:text-[12vw] font-black uppercase tracking-tighter spray-text italic" style={{ '--primary': primaryColor } as any}>
              Daria Zapolnova
            </h1>
          </div>
          <div className="reveal-item visible border-4 border-black bg-white px-16 py-8 shadow-[15px_15px_0_#000] z-10">
            <span className="mono text-sm font-black uppercase tracking-[0.8em] text-black">
              System_Awaiting_Transmission...
            </span>
          </div>
        </div>
      ) : (
        <>
          <header className="px-12 py-12 flex items-center justify-between z-50 sticky top-0 bg-opacity-95 backdrop-blur-xl border-b-2 border-black" style={{ backgroundColor: bgColor }}>
            <div className="flex items-center gap-10">
               <div className="w-12 h-12 bg-black text-white flex items-center justify-center rotate-45 shadow-[4px_4px_0_var(--primary)]">
                 <span className="unbounded text-sm -rotate-45 font-black">DZ</span>
               </div>
               <span className="unbounded text-3xl font-black uppercase tracking-tighter italic">
                 {data.siteTitle}
               </span>
            </div>
            <nav className="hidden lg:flex items-center gap-16">
              {data.navigationLinks.map((link, i) => (
                <a key={i} href={`#${link}`} className="mono text-[11px] font-black uppercase tracking-[0.8em] hover:text-red-500 transition-all border-b-2 border-transparent hover:border-red-500 pb-1">
                  {link}
                </a>
              ))}
            </nav>
            <div className="mono text-[10px] font-black opacity-30 hidden xl:block tracking-[0.4em] uppercase">
              STRATEGIC_DOSSIER // ACCESS_STABLE
            </div>
          </header>

          <main>
            {data.sections.map((section) => (
              <SectionRenderer 
                key={section.id}
                section={section} 
                primaryColor={primaryColor} 
                textColor={textColor}
                theme={theme}
                backgroundColor={bgColor}
              />
            ))}
          </main>

          <footer className="p-24 md:p-48 bg-black text-white relative overflow-hidden border-t-8 border-red-500">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-40 items-end relative z-10">
              <div className="reveal-item">
                <div className="mono text-xs text-red-500 font-black tracking-[1em] mb-16 uppercase">Final_Intervention_Report</div>
                <h2 className="unbounded text-7xl md:text-[10vw] font-black uppercase tracking-tighter leading-[0.8] mb-16">
                   {data.siteTitle.split(' ').map((n, i) => <React.Fragment key={i}>{n}<br /></React.Fragment>)}
                </h2>
                <div className="flex gap-6 items-center">
                  <div className="w-4 h-4 bg-red-500 rounded-full animate-pulse shadow-[0_0_20px_var(--primary)]"></div>
                  <span className="mono text-[10px] opacity-40 uppercase tracking-[1em] font-black">Identity_Established_v2.05</span>
                </div>
              </div>
              
              <div className="flex flex-col items-end gap-24 reveal-item">
                 <div className="flex gap-24">
                    <div className="text-right">
                       <div className="mono text-[11px] opacity-30 uppercase tracking-[0.6em] mb-8 font-black">Archive_Nodes</div>
                       <ul className="space-y-4 mono text-xs font-bold tracking-widest uppercase opacity-80">
                          {data.navigationLinks.map((link, i) => <li key={i} className="hover:text-red-500 cursor-pointer transition-all">/{link}</li>)}
                       </ul>
                    </div>
                    <div className="text-right">
                       <div className="mono text-[11px] opacity-30 uppercase tracking-[0.6em] mb-8 font-black">Link_Protocols</div>
                       <ul className="space-y-4 mono text-xs font-bold tracking-widest uppercase opacity-80">
                          <li className="hover:text-red-500 cursor-pointer transition-all">INSTAGRAM</li>
                          <li className="hover:text-red-500 cursor-pointer transition-all">LINKEDIN</li>
                          <li className="hover:text-red-500 cursor-pointer transition-all">BEHANCE</li>
                       </ul>
                    </div>
                 </div>
                 <div className="bg-red-500 text-black px-20 py-10 unbounded text-4xl font-black uppercase tracking-tighter italic hover:bg-white transition-all cursor-pointer shadow-[20px_20px_0_#fff]">
                    INITIATE+
                 </div>
              </div>
            </div>
            <div className="mt-60 border-t border-white/5 pt-16 flex flex-col md:flex-row justify-between items-center gap-8 mono text-[10px] font-black opacity-20 tracking-[1em] uppercase">
               <span>&copy; 2025 // Strategic_Design_Record</span>
               <div className="flex gap-12">
                 <span>Secure_Connection</span>
                 <span>Data_Encrypted</span>
               </div>
            </div>
          </footer>
        </>
      )}
    </div>
  );
};

export default Preview;