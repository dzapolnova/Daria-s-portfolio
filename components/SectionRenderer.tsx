import React from 'react';
import { SectionType, SiteSection, ThemeMode } from '../types';

interface SectionRendererProps {
  section: SiteSection;
  primaryColor: string;
  textColor: string;
  theme: ThemeMode;
  backgroundColor?: string;
}

const SprayDrip = ({ className = "", style = {} }: { className?: string, style?: React.CSSProperties }) => (
  <div className={`paint-drip ${className}`} style={style}></div>
);

const SpraySplat = ({ className = "", style = {} }: { className?: string, style?: React.CSSProperties }) => (
  <div className={`spray-splat ${className}`} style={style}></div>
);

const SectionRenderer: React.FC<SectionRendererProps> = ({ section, primaryColor, textColor, theme }) => {
  const isDark = theme === 'dark';
  
  // Colors locked to Primary (Red) for that high-contrast brutalist look
  const nameTextColor = primaryColor;
  const auraColor = primaryColor;
  const blobColor = primaryColor;
  
  const auraStyle = { 
    '--primary': primaryColor, 
    '--spray-color': nameTextColor,
    '--aura-color': auraColor
  } as React.CSSProperties;

  switch (section.type) {
    case SectionType.HERO:
      return (
        <section className="relative min-h-screen flex flex-col items-center justify-center p-8 md:p-20 overflow-hidden text-center">
          {/* Deep Background Layer */}
          <div className="absolute spray-blob w-[900px] h-[900px] -top-64 -left-48 opacity-[0.18]" style={{ backgroundColor: blobColor }}></div>
          <div className="absolute spray-blob w-[700px] h-[700px] -bottom-48 -right-48 opacity-[0.15]" style={{ backgroundColor: blobColor, animationDelay: '-8s' }}></div>
          
          <div className="relative z-20">
             {/* Diamond Marker */}
             <div 
                className="w-24 h-24 flex items-center justify-center mx-auto mb-16 rotate-45 shadow-sm relative z-10"
                style={{ backgroundColor: primaryColor }}
              >
                <span className="unbounded text-3xl font-black text-white -rotate-45">DZ</span>
              </div>
              
              {/* Chaotic Name Composition */}
              <div className="name-box group relative">
                {/* Behind Text Splatters */}
                <SpraySplat style={{ width: '110px', height: '110px', top: '-40px', left: '10%', opacity: 0.3, filter: 'blur(20px)', animationDelay: '0.4s', backgroundColor: auraColor }} />
                <SpraySplat style={{ width: '140px', height: '140px', bottom: '-60px', right: '5%', opacity: 0.2, filter: 'blur(25px)', animationDelay: '1.2s', backgroundColor: auraColor }} />
                
                {/* Sharp Detailed Splatters */}
                <SpraySplat style={{ width: '45px', height: '45px', top: '-15px', left: '25%', animationDelay: '0.1s', backgroundColor: auraColor }} />
                <SpraySplat style={{ width: '65px', height: '65px', bottom: '-25px', right: '18%', animationDelay: '0.3s', backgroundColor: auraColor }} />
                <SpraySplat style={{ width: '25px', height: '25px', top: '10px', right: '8%', animationDelay: '0.7s', backgroundColor: auraColor }} />
                <SpraySplat style={{ width: '35px', height: '35px', bottom: '40px', left: '-5%', animationDelay: '1.5s', backgroundColor: auraColor }} />
                
                {/* Dense Drip Matrix */}
                <SprayDrip className="left-6 top-full" style={{ height: '180px', width: '3.5px', animationDelay: '0.2s', backgroundColor: auraColor }} />
                <SprayDrip className="left-24 top-full" style={{ height: '110px', width: '2px', animationDelay: '0.8s', backgroundColor: auraColor, opacity: 0.6 }} />
                <SprayDrip className="right-10 top-full" style={{ height: '130px', width: '4px', animationDelay: '1.3s', backgroundColor: auraColor }} />
                <SprayDrip className="right-32 top-full" style={{ height: '70px', width: '1.5px', animationDelay: '0.5s', backgroundColor: auraColor, opacity: 0.5 }} />
                <SprayDrip className="left-1/2 top-full -translate-x-1/2" style={{ height: '220px', width: '2px', animationDelay: '1.9s', backgroundColor: auraColor, opacity: 0.3 }} />

                <h1 
                  className="unbounded text-6xl md:text-[9vw] font-black leading-[0.8] uppercase tracking-tighter spray-text italic select-none relative z-10"
                  style={auraStyle}
                >
                  {section.title || "Daria Zapolnova"}
                </h1>
                
                {/* Front Overlapping Splat (subtle) */}
                <SpraySplat style={{ width: '15px', height: '15px', top: '20%', left: '42%', zIndex: 11, opacity: 0.6, animationDelay: '2.1s', backgroundColor: auraColor }} />
              </div>

              {/* Technical Info Box */}
              <div className="screenshot-box max-w-3xl mx-auto mt-8 relative z-10 shadow-[0_20px_50px_rgba(0,0,0,0.3)] border-black" style={{ backgroundColor: '#F5F5F5' }}>
                 <div className="mb-4">
                   <span className="text-[14px] font-black uppercase tracking-[0.6em] inline-block border-b-2 border-black/10 pb-2" style={{ color: '#1A1A1A' }}>
                     {section.subtitle || "Editorial Media Engine"}
                   </span>
                 </div>
                 
                 <div className="flex items-center justify-center gap-8 text-[16px] font-black uppercase tracking-[0.3em] mb-4" style={{ color: '#1A1A1A' }}>
                   <span className="w-2 h-2 rounded-full" style={{ backgroundColor: primaryColor }}></span>
                   <span>Junior Marketing Media Specialist</span>
                   <span className="w-2 h-2 rounded-full" style={{ backgroundColor: primaryColor }}></span>
                 </div>
                 
                 <p className="text-[11px] font-black uppercase tracking-[0.7em] leading-relaxed border-t border-black/5 pt-4" style={{ color: '#1A1A1A', opacity: 0.8 }}>
                   {section.content || "Edition v6.5 // ARCHIVE_ACCESS"}
                 </p>
              </div>
          </div>
        </section>
      );

    case SectionType.GALLERY:
      return (
        <section className="py-60 px-8 md:px-20 border-t-2 relative overflow-hidden" style={{ borderColor: `${textColor}11` }}>
          <div className="max-w-7xl mx-auto relative z-10">
            <div className="flex justify-between items-end border-b-2 border-current/10 pb-10 mb-32">
               <h2 className="unbounded text-6xl md:text-8xl font-black uppercase tracking-tighter">ARCHIVES</h2>
               <span className="text-[11px] font-black uppercase tracking-[0.8em] opacity-30 pb-4 hidden md:block">COLLECTION_025</span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-16">
              {section.items?.map((item, idx) => (
                <div key={idx} className="group relative border-2 border-current/5 hover:border-current transition-all duration-500 overflow-hidden bg-white shadow-lg">
                  <div className="aspect-[3/4] overflow-hidden grayscale contrast-[1.3] group-hover:grayscale-0 transition-all duration-700">
                    <img src={item.imageUrl} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000" alt="" />
                  </div>
                  <div className={`p-10 transition-all duration-500 border-t border-current/5 ${isDark ? 'bg-zinc-900 text-white' : 'bg-white text-black'}`}>
                    <div className="flex justify-between items-center mb-4">
                      <span className="text-[9px] font-black uppercase tracking-widest opacity-30">ID_0{idx + 10}</span>
                      <div className="w-2 h-2 rounded-full" style={{ backgroundColor: primaryColor }}></div>
                    </div>
                    <h3 className="unbounded text-2xl font-black uppercase tracking-tighter leading-tight">{item.title}</h3>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      );

    case SectionType.CONTACT:
      return (
        <section className="py-72 px-8 text-center relative overflow-hidden">
          {/* Background Blobs for Contact Section */}
          <div className="absolute spray-blob w-[500px] h-[500px] -top-32 -right-32 opacity-15" style={{ backgroundColor: blobColor }}></div>
          <div className="absolute spray-blob w-[400px] h-[400px] -bottom-32 -left-32 opacity-10" style={{ backgroundColor: blobColor, animationDelay: '-12s' }}></div>

          <div className="relative inline-block mb-32 group">
             {/* Decorative drips for the Connect title */}
             <SprayDrip className="left-10 top-full" style={{ height: '80px', width: '2px', animationDelay: '0.5s', backgroundColor: auraColor }} />
             <SpraySplat style={{ width: '30px', height: '30px', top: '-20px', right: '10%', animationDelay: '0.8s', backgroundColor: auraColor }} />

             <h2 className="unbounded text-7xl md:text-[14vw] font-black uppercase tracking-tighter leading-none spray-text italic transition-all duration-1000" style={auraStyle}>
               CONNECT
             </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 border-2 max-w-6xl mx-auto bg-black shadow-2xl overflow-hidden" style={{ borderColor: textColor }}>
             {['Instagram', 'LinkedIn', 'E-Mail'].map((plat, i) => (
               <div key={i} className={`p-16 border-r-2 last:border-0 group cursor-pointer transition-colors duration-500 relative overflow-hidden ${isDark ? 'bg-zinc-900' : 'bg-white'}`} style={{ borderColor: `${textColor}22` }}>
                  <div className="absolute inset-0 bg-primary opacity-0 group-hover:opacity-100 transition-opacity" style={{ backgroundColor: primaryColor }}></div>
                  <div className="relative z-10 flex flex-col gap-6 items-center">
                    <span className="text-[9px] font-black uppercase tracking-[0.8em] opacity-30 group-hover:text-black/40">Channel_0{i+1}</span>
                    <span className={`unbounded text-3xl font-black uppercase tracking-tighter group-hover:text-black transition-colors ${isDark ? 'text-white' : 'text-black'}`}>{plat}</span>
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