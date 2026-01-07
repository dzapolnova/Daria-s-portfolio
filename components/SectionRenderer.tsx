import React from 'react';
import { SectionType, SiteSection, ThemeMode } from '../types';

interface SectionRendererProps {
  section: SiteSection;
  primaryColor: string;
  textColor: string;
  theme: ThemeMode;
  backgroundColor?: string;
}

const SectionRenderer: React.FC<SectionRendererProps> = ({ section, primaryColor, textColor, theme }) => {
  const isDark = theme === 'dark';
  const auraStyle = { '--primary': primaryColor } as React.CSSProperties;

  switch (section.type) {
    case SectionType.HERO:
      return (
        <section className="relative min-h-screen flex flex-col items-center justify-center p-8 md:p-24 overflow-hidden grid-bg">
          <div className="absolute w-[80vw] h-[80vw] max-w-[800px] opacity-[0.08] blur-[120px] rounded-full" style={{ backgroundColor: primaryColor }}></div>
          
          <div className="relative z-20 w-full max-w-7xl">
            <div className="reveal-item flex flex-col items-start mb-24">
              <div className="w-16 h-16 border-2 border-black flex items-center justify-center mb-8 rotate-45 bg-white shadow-[6px_6px_0_#000]">
                <span className="unbounded text-xl font-black -rotate-45">DZ</span>
              </div>
              <div className="mono text-[10px] font-black tracking-[0.6em] text-red-500 uppercase">System_Entry_v2.05</div>
            </div>
            
            <div className="relative mb-20">
              <h1 className="unbounded text-[12vw] font-black leading-[0.75] uppercase tracking-tighter spray-text italic select-none" style={auraStyle}>
                {section.title}
              </h1>
            </div>

            <div className="reveal-item grid grid-cols-1 md:grid-cols-2 gap-12 items-end">
              <div className="border-l-4 border-black pl-8 max-w-md">
                <h2 className="unbounded text-2xl font-black uppercase mb-4">{section.subtitle}</h2>
                <p className="mono text-[11px] font-bold opacity-60 leading-relaxed uppercase tracking-widest">{section.content}</p>
              </div>
              <div className="flex justify-end">
                <div className="bg-black text-white p-8 shadow-[12px_12px_0_var(--primary)] text-right">
                  <div className="mono text-[9px] opacity-40 mb-2">STATUS: ACTIVE</div>
                  <div className="unbounded text-lg font-black italic">STRATEGIC_DOSSIER</div>
                </div>
              </div>
            </div>
          </div>
        </section>
      );

    case SectionType.MANIFESTO:
      return (
        <section className="py-72 px-8 md:px-24 bg-black text-white relative overflow-hidden">
          <div className="absolute top-0 right-0 p-12 opacity-5 unbounded text-[30vw] font-black leading-none pointer-events-none">LOGIC</div>
          <div className="max-w-6xl relative z-10">
            <span className="mono text-xs font-black tracking-[1em] text-red-500 mb-16 block uppercase">/ CORE_IDENTITY_PROTOCOL</span>
            <h2 className="unbounded text-4xl md:text-8xl font-black uppercase tracking-tighter leading-[0.88] reveal-item">
              {section.content}
            </h2>
          </div>
        </section>
      );

    case SectionType.GALLERY:
      return (
        <section className="py-48 px-8 md:px-24 grid-bg border-y-2 border-black/5">
          <div className="max-w-[1400px] mx-auto">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-32 gap-8 reveal-item">
              <h2 className="unbounded text-6xl md:text-9xl font-black uppercase tracking-tighter leading-none">ARCHIVES</h2>
              <div className="mono text-xs font-bold opacity-30 text-right tracking-widest uppercase pb-4">
                [Field_Reports_Q4_2024]<br/>Encryption: Level_4
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-32">
              {section.items?.map((item, idx) => (
                <div key={idx} className="reveal-item brutalist-card group flex flex-col h-full">
                  <div className="aspect-[16/10] overflow-hidden bg-zinc-200 border-b-2 border-black relative">
                    {item.imageUrl && (
                      <img src={item.imageUrl} className="w-full h-full object-cover grayscale transition-all duration-1000 group-hover:grayscale-0 group-hover:scale-105" alt={item.title} />
                    )}
                    <div className="absolute top-8 left-8 flex gap-4">
                      <span className="bg-black text-white px-4 py-1 mono text-[10px] font-black uppercase">{item.label}</span>
                      <span className="bg-red-500 text-white px-4 py-1 mono text-[10px] font-black uppercase">{item.date}</span>
                    </div>
                  </div>
                  <div className="p-12 flex flex-col justify-between flex-1">
                    <div>
                      <h3 className="unbounded text-4xl font-black uppercase tracking-tighter mb-8 leading-none">{item.title}</h3>
                      <p className="mono text-[11px] leading-relaxed opacity-60 font-semibold mb-12 uppercase tracking-wide">{item.description}</p>
                    </div>
                    <div className="flex flex-wrap gap-3 pt-8 border-t-2 border-black/5">
                      {item.tags?.map((tag, t) => (
                        <span key={t} className="mono text-[9px] font-black uppercase tracking-widest border border-black/10 px-4 py-2 bg-black/5">#{tag}</span>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      );

    case SectionType.DOSSIER:
      return (
        <section className="py-48 px-8 md:px-24 bg-zinc-100 relative overflow-hidden border-b-2 border-black">
          <div className="max-w-7xl mx-auto">
            <div className="mb-24 reveal-item">
              <span className="bg-red-500 text-white px-6 py-2 mono text-xs font-black tracking-[0.5em] mb-8 inline-block uppercase">Operational_Capabilities</span>
              <h2 className="unbounded text-5xl md:text-9xl font-black uppercase tracking-tighter leading-none">SYSTEMS</h2>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-black border border-black">
              {section.items?.map((item, idx) => (
                <div key={idx} className="reveal-item p-16 bg-white hover:bg-black hover:text-white transition-all group relative overflow-hidden">
                  <div className="flex justify-between items-start mb-16 relative z-10">
                    <span className="mono text-[10px] font-black opacity-20 tracking-[0.6em] group-hover:opacity-40">NODE_0{idx}</span>
                    <div className="w-6 h-6 border-2 border-current rotate-45 group-hover:border-red-500"></div>
                  </div>
                  <h3 className="unbounded text-2xl font-black uppercase tracking-tighter mb-8 relative z-10">{item.title}</h3>
                  <p className="mono text-[11px] leading-relaxed opacity-50 font-bold uppercase tracking-widest relative z-10 group-hover:opacity-80">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
      );

    case SectionType.CONTACT:
      return (
        <section className="py-72 px-8 text-center grid-bg">
          <div className="reveal-item relative inline-block mb-40 group">
            <div className="absolute left-1/2 -bottom-24 w-px h-48 bg-black opacity-10"></div>
            <h2 className="unbounded text-7xl md:text-[16vw] font-black uppercase tracking-tighter leading-none spray-text italic transition-all duration-1000 group-hover:scale-110" style={auraStyle}>
              CONNECT
            </h2>
          </div>

          <div className="reveal-item grid grid-cols-1 md:grid-cols-3 gap-px bg-black border-4 border-black max-w-7xl mx-auto shadow-[30px_30px_0_rgba(0,0,0,0.05)]">
            {['Instagram', 'LinkedIn', 'E-Mail'].map((plat, i) => (
              <div key={i} className="p-24 bg-white hover:bg-red-500 group cursor-pointer transition-all overflow-hidden relative">
                <div className="relative z-10 flex flex-col gap-10 items-center">
                  <span className="mono text-[10px] font-black uppercase tracking-[1em] opacity-30 group-hover:text-black/50 transition-colors">LINK_0{i+1}</span>
                  <span className="unbounded text-3xl font-black uppercase tracking-tighter group-hover:text-white transition-colors">{plat}</span>
                  <div className="w-12 h-12 border-2 border-black flex items-center justify-center rotate-45 group-hover:border-white group-hover:bg-white transition-all">
                    <div className="w-2 h-2 bg-black"></div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      );

    default:
      return null;
  }
};

export default SectionRenderer;