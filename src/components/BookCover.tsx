import React from 'react';

interface BookCoverProps {
  id: string;
  title: string;
  author: string;
  coverStyle: 'midnight' | 'atomic' | 'ends' | 'silent' | 'alchemist' | 'think' | 'hobbit' | 'fourwinds' | 'richdad' | 'girl';
}

export const BookCover: React.FC<BookCoverProps> = ({ id, title, author, coverStyle }) => {
  // Common 3D spine and shine overlay for high realism
  const shineOverlay = (
    <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/10 to-white/5 opacity-40 mix-blend-overlay pointer-events-none rounded-r-[4px]" />
  );

  const pagesEdge = (
    <div className="absolute top-[1.5%] bottom-[1.5%] right-0 w-[4px] bg-gradient-to-r from-neutral-300 via-neutral-100 to-white rounded-r shadow-inner pointer-events-none z-10 opacity-70" />
  );

  const spineLine = (
    <div className="absolute top-0 bottom-0 left-0 w-[10px] bg-gradient-to-r from-black/40 via-black/10 to-transparent pointer-events-none z-10" />
  );

  const bookShadow = (
    <div className="absolute -left-1 top-1 bottom-1 w-2 bg-black/30 rounded-l-[2px] blur-[1px] pointer-events-none" />
  );

  const cardBaseStyle = "relative w-full h-full rounded-r-[4px] shadow-2xl flex flex-col justify-between p-4 overflow-hidden select-none border-y border-r border-[#ffffff0a]";

  switch (coverStyle) {
    case 'midnight':
      return (
        <div id={`cover-${id}`} className={`${cardBaseStyle} bg-gradient-to-b from-[#0f1d3a] via-[#091024] to-[#050814] text-white`}>
          {bookShadow}
          {shineOverlay}
          {spineLine}
          
          {/* Celestial background details */}
          <div className="absolute inset-0 pointer-events-none">
            {/* Stars */}
            <div className="absolute top-8 left-12 w-[2px] h-[2px] bg-yellow-200/80 rounded-full animate-ping" />
            <div className="absolute top-16 right-16 w-1 h-1 bg-yellow-100 rounded-full opacity-60" />
            <div className="absolute top-28 left-6 w-[2px] h-[2px] bg-white rounded-full opacity-40" />
            <div className="absolute top-44 right-8 w-1 h-1 bg-yellow-200 rounded-full opacity-50" />
            <div className="absolute top-12 right-28 w-[3px] h-[3px] bg-white/70 rounded-full" />
            <div className="absolute top-1/2 left-1/3 w-[2px] h-[2px] bg-yellow-100 rounded-full opacity-40" />
            <div className="absolute top-2/3 right-1/4 w-[2px] h-[2px] bg-white rounded-full opacity-70" />
            {/* Soft interstellar dust */}
            <div className="absolute top-1/4 left-1/4 w-32 h-32 bg-blue-500/10 rounded-full blur-2xl" />
            <div className="absolute bottom-1/4 right-1/4 w-28 h-28 bg-indigo-500/10 rounded-full blur-2xl" />
          </div>

          <div className="z-10 flex flex-col items-center pt-4">
            <span className="font-serif text-[10px] tracking-[0.2em] text-[#d4af37]/80 uppercase block mb-1">THE NEW YORK TIMES BESTSELLER</span>
            <div className="h-[1px] w-8 bg-[#d4af37]/40 mb-3" />
            <span className="font-serif text-[12px] tracking-[0.3em] text-[#fcf8e3]/90 uppercase font-light">THE</span>
          </div>

          <div className="z-10 flex flex-col items-center my-auto px-1">
            <h3 className="font-serif text-[21px] font-bold tracking-[0.1em] text-center leading-[1.2] text-[#fcf8e3] uppercase drop-shadow-md">
              MIDNIGHT
            </h3>
            <h3 className="font-serif text-[21px] font-bold tracking-[0.1em] text-center leading-[1.2] text-[#fcf8e3] uppercase drop-shadow-md mt-1">
              LIBRARY
            </h3>
          </div>

          {/* Minimal illustration of house */}
          <div className="z-10 flex flex-col items-center pb-2">
            <svg className="w-16 h-16 text-[#fcf8e3]/70 drop-shadow-2xl mb-4" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
              {/* Ground */}
              <line x1="10" y1="85" x2="90" y2="85" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
              {/* Simple atmospheric house structure */}
              <rect x="35" y="45" width="30" height="40" stroke="currentColor" strokeWidth="1.5" fill="#091024" />
              <polygon points="30,45 50,25 70,45" stroke="currentColor" strokeWidth="1.5" fill="#091024" />
              {/* Crescent Moon */}
              <path d="M70,12 A10,10 0 0 0 78,28 A12,12 0 0 1 70,12 Z" fill="#fcf8e3" opacity="0.8" />
              {/* Glowing window */}
              <rect x="42" y="55" width="6" height="8" fill="#fbbf24" className="shadow-lg animate-pulse" />
              <rect x="52" y="55" width="6" height="8" fill="#fbbf24" className="shadow-lg animate-pulse" />
              {/* Small chimney smoke */}
              <path d="M62,33 Q64,25 61,20" stroke="currentColor" strokeWidth="1" strokeDasharray="2,2" opacity="0.6" />
            </svg>
            <span className="font-sans text-[11px] font-bold tracking-[0.2em] text-[#d4af37] uppercase">{author}</span>
          </div>
          {pagesEdge}
        </div>
      );

    case 'atomic':
      return (
        <div id={`cover-${id}`} className={`${cardBaseStyle} bg-[#f5f1e8] text-[#1e2327] border-r border-[#00000010]`}>
          {bookShadow}
          {shineOverlay}
          {spineLine}
          
          <div className="z-10 flex flex-col items-center pt-2">
            <span className="font-sans text-[8px] font-extrabold tracking-[0.1em] text-center text-red-700/90 uppercase leading-[1.2]">
              Tiny Changes, Remarkable Results
            </span>
            <div className="h-[0.5px] w-12 bg-neutral-400 my-1.5" />
          </div>

          {/* Dotted target graphic for Atomic Habits */}
          <div className="absolute inset-0 pointer-events-none flex items-center justify-center opacity-70">
            <svg className="w-56 h-56 text-[#5b646c]/15" viewBox="0 0 100 100" fill="none">
              <circle cx="50" cy="50" r="10" stroke="currentColor" strokeWidth="0.5" strokeDasharray="2,2" />
              <circle cx="50" cy="50" r="22" stroke="currentColor" strokeWidth="0.5" strokeDasharray="3,3" />
              <circle cx="50" cy="50" r="34" stroke="currentColor" strokeWidth="0.5" strokeDasharray="2,4" />
              {/* Abstract particle explosion */}
              {[45, 135, 225, 315, 90, 180, 270, 360].map((deg, i) => {
                const rad = (deg * Math.PI) / 180;
                const x = 50 + 26 * Math.cos(rad);
                const y = 50 + 26 * Math.sin(rad);
                return <circle key={i} cx={x} cy={y} r="1.5" fill={i % 3 === 0 ? "#b91c1c" : i % 3 === 1 ? "#22c55e" : "#1e2327"} opacity="0.6" />;
              })}
            </svg>
          </div>

          <div className="z-10 flex flex-col items-center my-auto">
            <h3 className="font-serif text-[28px] font-extrabold tracking-tight leading-none text-[#121416] text-center mb-1">
              Atomic
            </h3>
            <h3 className="font-serif text-[28px] font-extrabold tracking-tight leading-none text-[#121416] text-center mb-4">
              Habits
            </h3>
            <div className="px-3 text-center">
              <p className="font-sans text-[8px] font-semibold text-neutral-600 tracking-wide uppercase leading-tight max-w-[120px]">
                An Easy & Proven Way to Build Good Habits & Break Bad Ones
              </p>
            </div>
          </div>

          <div className="z-10 flex flex-col items-center pb-2">
            <div className="h-[2px] w-6 bg-[#1e2327] mb-2" />
            <span className="font-sans text-[11px] font-extrabold tracking-[0.1em] text-[#1e2327] uppercase">{author}</span>
          </div>
          {pagesEdge}
        </div>
      );

    case 'ends':
      return (
        <div id={`cover-${id}`} className={`${cardBaseStyle} bg-gradient-to-tr from-[#ead2cd] via-[#ebd9d4] to-[#ecc8c1] text-[#331111]`}>
          {bookShadow}
          {shineOverlay}
          {spineLine}

          {/* Sakura/Flower background vector */}
          <div className="absolute inset-0 opacity-[0.25] pointer-events-none mix-blend-multiply flex items-center justify-center">
            <svg className="w-full h-full text-[#b45309]" viewBox="0 0 100 120" fill="none">
              <path d="M10,80 Q30,50 40,20" stroke="currentColor" strokeWidth="1" strokeLinecap="round" />
              <path d="M40,20 Q60,40 85,30" stroke="currentColor" strokeWidth="0.8" />
              <path d="M30,35 Q10,25 5,10" stroke="currentColor" strokeWidth="0.6" />
              <circle cx="30" cy="35" r="4" fill="#ec4899" />
              <circle cx="40" cy="20" r="5" fill="#f43f5e" />
              <circle cx="65" cy="35" r="4.5" fill="#ec4899" />
              <circle cx="85" cy="30" r="3" fill="#f43f5e" />
              <circle cx="20" cy="65" r="5" fill="#fda4af" />
              <circle cx="75" cy="60" r="4" fill="#fda4af" />
            </svg>
          </div>

          <div className="z-10 flex flex-col items-center pt-2">
            <span className="font-sans text-[8px] tracking-[0.2em] font-bold text-[#622a2a] uppercase text-center block mb-0.5">THE #1 NEW YORK TIMES BESTSELLER</span>
            <div className="w-[150px] h-[0.5px] bg-[#622a2a]/20 mb-3" />
          </div>

          <div className="z-10 flex flex-col items-center my-auto">
            <h3 className="font-serif text-[24px] font-extrabold tracking-normal text-center leading-none text-[#521c1c] drop-shadow-sm uppercase">
              IT ENDS
            </h3>
            <span className="font-serif text-[18px] italic tracking-wide text-[#703030]/80 lowercase font-light my-1">— WITH —</span>
            <h3 className="font-serif text-[28px] font-extrabold tracking-normal text-center leading-none text-[#521c1c] drop-shadow-md uppercase">
              US
            </h3>
          </div>

          <div className="z-10 flex flex-col items-center pb-2">
            <span className="font-sans text-[11px] font-bold tracking-[0.25em] text-[#521c1c] uppercase text-center">{author}</span>
          </div>
          {pagesEdge}
        </div>
      );

    case 'silent':
      return (
        <div id={`cover-${id}`} className={`${cardBaseStyle} bg-[#ebdccb] text-[#2c1d1a]`}>
          {bookShadow}
          {shineOverlay}
          {spineLine}

          <div className="z-10 flex flex-col items-center pt-2">
            <span className="font-sans text-[8px] tracking-[0.2em] text-[#5c4a45] uppercase text-center block">OVER 4 MILLION COPIES SOLD</span>
            <div className="w-12 h-[1px] bg-neutral-900/40 mt-1" />
          </div>

          {/* Red paint stroke effect across the title */}
          <div className="absolute inset-0 pointer-events-none flex items-center justify-center opacity-85 mix-blend-multiply z-10 w-full h-full">
            <div className="w-[120%] h-10 bg-gradient-to-r from-red-800 via-red-600 to-red-800 -rotate-[15deg] blur-[1px] shadow-lg flex items-center justify-center">
              {/* subtle paint stroke edge texture */}
              <div className="w-full h-full bg-gradient-to-b from-transparent via-black/10 to-transparent" />
            </div>
          </div>

          <div className="z-20 flex flex-col items-center my-auto">
            <h3 className="font-serif text-[20px] font-extrabold tracking-[0.1em] text-center leading-none text-[#1b1210] uppercase">
              THE
            </h3>
            <h3 className="font-serif text-[23px] font-extrabold tracking-[0.1em] text-center leading-tight text-[#1b1210] uppercase my-0.5">
              SILENT
            </h3>
            <h3 className="font-serif text-[23px] font-extrabold tracking-[0.15em] text-center leading-none text-[#1b1210] uppercase">
              PATIENT
            </h3>
          </div>

          <div className="z-20 flex flex-col items-center pb-2">
            <span className="font-sans text-[11px] font-medium tracking-[0.2em] text-[#2c1d1a] uppercase text-center font-bold">{author}</span>
          </div>
          {pagesEdge}
        </div>
      );

    case 'alchemist':
      return (
        <div id={`cover-${id}`} className={`${cardBaseStyle} bg-gradient-to-b from-[#b45309] via-[#853603] to-[#451a03] text-[#fef3c7]`}>
          {bookShadow}
          {shineOverlay}
          {spineLine}

          <div className="z-10 flex flex-col items-center pt-2">
            <span className="font-sans text-[7px] tracking-[0.25em] text-amber-200/90 uppercase text-center block mb-0.5">THE INTERNATIONAL BESTSELLER</span>
            <div className="w-24 h-[0.5px] bg-amber-400/30" />
          </div>

          {/* Alchemical Sun Wheel Symbol */}
          <div className="absolute inset-0 pointer-events-none flex items-center justify-center opacity-[0.2]">
            <svg className="w-48 h-48 text-amber-300" viewBox="0 0 100 100" fill="none">
              <circle cx="50" cy="50" r="32" stroke="currentColor" strokeWidth="1" />
              <circle cx="50" cy="50" r="28" stroke="currentColor" strokeWidth="0.5" strokeDasharray="2,2" />
              <line x1="50" y1="10" x2="50" y2="90" stroke="currentColor" strokeWidth="0.8" />
              <line x1="10" y1="50" x2="90" y2="50" stroke="currentColor" strokeWidth="0.8" />
              {/* sun rays */}
              {[45, 135, 225, 315].map((deg, i) => {
                const rad = (deg * Math.PI) / 180;
                const x1 = 50 + 8 * Math.cos(rad);
                const y1 = 50 + 8 * Math.sin(rad);
                const x2 = 50 + 38 * Math.cos(rad);
                const y2 = 50 + 38 * Math.sin(rad);
                return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke="currentColor" strokeWidth="0.5" />;
              })}
              <circle cx="50" cy="50" r="8" fill="currentColor" />
            </svg>
          </div>

          <div className="z-10 flex flex-col items-center my-auto">
            <span className="font-serif text-[11px] tracking-[0.4em] text-amber-200/80 mb-2">THE</span>
            <h3 className="font-serif text-[24px] font-bold tracking-[0.2em] text-[#fffbeb] text-center leading-none font-medium drop-shadow-lg uppercase">
              ALCHEMIST
            </h3>
          </div>

          <div className="z-10 flex flex-col items-center pb-2">
            <span className="font-sans text-[11px] font-medium tracking-[0.2em] text-[#fde68a] uppercase text-center font-bold">{author}</span>
          </div>
          {pagesEdge}
        </div>
      );

    case 'think':
      return (
        <div id={`cover-${id}`} className={`${cardBaseStyle} bg-gradient-to-b from-[#1b3424] via-[#0d1c12] to-[#040805] text-amber-200 border border-amber-500/20`}>
          {bookShadow}
          {shineOverlay}
          {spineLine}

          {/* Luxury frame border */}
          <div className="absolute inset-2 border border-amber-500/10 rounded pointer-events-none" />
          <div className="absolute inset-3 border border-amber-500/30 rounded pointer-events-none" />

          <div className="z-10 flex flex-col items-center pt-2">
            <span className="font-serif text-[7px] tracking-[0.25em] text-amber-500/90 uppercase text-center font-bold">THE CLASSIC ROADMAP TO RICHES</span>
          </div>

          <div className="z-10 flex flex-col items-center my-auto text-center px-1">
            <h3 className="font-serif text-[20px] font-black tracking-widest text-amber-400 uppercase leading-[1.1] drop-shadow-md">
              THINK
            </h3>
            <h4 className="font-serif text-[11px] italic tracking-widest text-amber-500/80 uppercase my-0.5 leading-tight">AND</h4>
            <h3 className="font-serif text-[20px] font-black tracking-widest text-amber-400 uppercase leading-[1.1] drop-shadow-md mb-1">
              GROW
            </h3>
            <h3 className="font-serif text-[22px] font-black tracking-[0.12em] text-amber-400 uppercase leading-none drop-shadow-md">
              RICH
            </h3>
          </div>

          <div className="z-10 flex flex-col items-center pb-3">
            <div className="h-[0.5px] w-8 bg-amber-500/40 mb-1.5" />
            <span className="font-sans text-[10px] font-semibold tracking-[0.15em] text-amber-500 uppercase text-center">{author}</span>
          </div>
          {pagesEdge}
        </div>
      );

    case 'hobbit':
      return (
        <div id={`cover-${id}`} className={`${cardBaseStyle} bg-[#0b2816] text-[#dfcc99]`}>
          {bookShadow}
          {shineOverlay}
          {spineLine}

          {/* Old map or fantasy vector runic ring in background */}
          <div className="absolute inset-0 pointer-events-none flex items-center justify-center opacity-25">
            <svg className="w-52 h-52 text-[#dfcc99]" viewBox="0 0 100 100" fill="none">
              <circle cx="50" cy="50" r="38" stroke="currentColor" strokeWidth="0.8" />
              {/* Mountain ridge inside */}
              <path d="M25,60 L40,42 L55,55 L75,35 L85,55" stroke="currentColor" strokeWidth="0.8" strokeLinecap="round" />
              <path d="M15,65 Q50,75 85,65" stroke="currentColor" strokeWidth="0.8" />
              {/* Rune texts simple loops */}
              <circle cx="50" cy="50" r="32" stroke="currentColor" strokeWidth="0.4" strokeDasharray="2,3" />
            </svg>
          </div>

          <div className="z-10 flex flex-col items-center pt-2">
            <span className="font-serif text-[8px] tracking-[0.25em] text-[#dfcc99]/70 uppercase text-center block">THE ORIGINAL MASTERPIECE</span>
            <div className="w-16 h-[0.5px] bg-[#dfcc99]/30 mt-1" />
          </div>

          <div className="z-10 flex flex-col items-center my-auto">
            <span className="font-serif text-[11px] tracking-[0.3em] font-light text-[#dfcc99]/80 uppercase mb-1">THE</span>
            <h3 className="font-serif text-[25px] font-bold tracking-[0.1em] text-center leading-none text-[#dfcc99] uppercase drop-shadow-md">
              HOBBIT
            </h3>
          </div>

          <div className="z-10 flex flex-col items-center pb-2">
            <span className="font-serif text-[10px] tracking-[0.2em] text-[#dfcc99] uppercase text-center font-bold">{author}</span>
          </div>
          {pagesEdge}
        </div>
      );

    case 'fourwinds':
      return (
        <div id={`cover-${id}`} className={`${cardBaseStyle} bg-gradient-to-b from-[#091a32] via-[#051121] to-[#01050a] text-amber-200`}>
          {bookShadow}
          {shineOverlay}
          {spineLine}

          {/* Golden leaves / wheat stalks frame */}
          <div className="absolute inset-0 pointer-events-none flex items-center justify-center opacity-30">
            <svg className="w-full h-full text-amber-200" viewBox="0 0 100 120" fill="none">
              {/* Curved leaf border left/right */}
              <path d="M15,95 C15,40 30,25 50,15 C70,25 85,40 85,95" stroke="currentColor" strokeWidth="0.7" strokeLinecap="round" />
              <path d="M25,95 C25,50 35,38 50,28 C65,38 75,50 75,95" stroke="currentColor" strokeWidth="0.4" strokeDasharray="1,1" />
            </svg>
          </div>

          <div className="z-10 flex flex-col items-center pt-2">
            <span className="font-serif text-[10px] tracking-[0.15em] text-center text-amber-400 uppercase font-medium">{author}</span>
            <div className="w-10 h-[0.5px] bg-amber-500/30 mt-1.5" />
          </div>

          <div className="z-10 flex flex-col items-center my-auto text-center px-1">
            <h3 className="font-serif text-[16px] font-bold tracking-[0.3em] text-[#ffffff] uppercase leading-none mb-1">
              THE
            </h3>
            <h3 className="font-serif text-[18px] font-bold tracking-[0.2em] text-[#ffffff] uppercase leading-none mb-1">
              FOUR
            </h3>
            <h3 className="font-serif text-[18px] font-bold tracking-[0.25em] text-[#ffffff] uppercase leading-none">
              WINDS
            </h3>
          </div>

          <div className="z-10 flex flex-col items-center pb-2">
            <span className="font-sans text-[8px] tracking-[0.1em] text-neutral-400 font-bold uppercase text-center block">HISTORICAL FICTION CRITICS CHOICE</span>
          </div>
          {pagesEdge}
        </div>
      );

    case 'richdad':
      return (
        <div id={`cover-${id}`} className={`${cardBaseStyle} bg-gradient-to-b from-[#2e0828] to-[#120310] text-[#ffde35]`}>
          {bookShadow}
          {shineOverlay}
          {spineLine}

          {/* Yellow solid bottom header/accent blocks typical of Rich Dad Poor Dad layout */}
          <div className="absolute left-[10px] right-0 bottom-[55px] h-[34px] bg-[#ffde35] text-neutral-900 flex flex-col justify-center items-center z-10 font-bold px-2">
            <span className="font-sans text-[11px] font-black tracking-tighter leading-none text-center">RICH DAD POOR DAD</span>
            <span className="font-sans text-[5px] font-bold tracking-[0.1em] mt-0.5 uppercase leading-none">What The Rich Teach Their Kids About Money</span>
          </div>

          <div className="z-10 flex flex-col items-start pt-2 px-1">
            <span className="font-sans text-[6px] font-bold tracking-widest text-[#ffffff]/80 uppercase leading-none">#1 PERSONAL FINANCE BOOK</span>
            <div className="h-[2px] w-4 bg-[#ffde35] mt-1" />
          </div>

          {/* Golden styled large background texts */}
          <div className="my-auto z-0 flex flex-col items-center w-full px-2">
            <div className="font-sans text-[26px] font-black tracking-tight leading-none text-[#ffde35] opacity-95 text-center flex flex-col drop-shadow-md">
              <span>RICH</span>
              <span className="text-white text-[18px] leading-tight font-light font-serif">DAD</span>
              <span className="text-[#991b1b] text-[15px] font-sans font-extrabold tracking-widest bg-white/10 px-1 py-0.5 rounded mt-0.5">POOR DAD</span>
            </div>
            
            {/* Minimalist face profile/symbol vector */}
            <svg className="w-10 h-10 mt-3 text-white/30" viewBox="0 0 100 100" fill="currentColor">
              {/* Smiling vector profile block */}
              <circle cx="50" cy="45" r="22" opacity="0.4" />
              <path d="M30,80 Q50,60 70,80 Z" opacity="0.4" />
            </svg>
          </div>

          <div className="z-10 flex flex-col items-center pb-2 pt-6">
            <span className="font-sans text-[9px] font-bold tracking-[0.15em] text-[#ffffff] uppercase text-center leading-none">{author}</span>
          </div>
          {pagesEdge}
        </div>
      );

    case 'girl':
      return (
        <div id={`cover-${id}`} className={`${cardBaseStyle} bg-gradient-to-b from-[#18181b] via-[#09090b] to-[#020202] text-zinc-100`}>
          {bookShadow}
          {shineOverlay}
          {spineLine}

          {/* Grid overlay for window-like/train track look */}
          <div className="absolute inset-0 pointer-events-none opacity-10 bg-[linear-gradient(rgba(255,255,255,0.05)_1px,_transparent_1px),_linear-gradient(90deg,_rgba(255,255,255,0.05)_1px,_transparent_1px)] bg-[size:10px_10px]" />
          
          <div className="z-10 flex flex-col items-center pt-2">
            <span className="font-sans text-[8px] tracking-[0.2em] text-[#ffd200] font-bold uppercase text-center block mb-0.5">THE THRILLER DILEMMA</span>
            <div className="w-6 h-[0.5px] bg-[#ffd200]/40" />
          </div>

          <div className="z-10 flex flex-col items-center my-auto">
            <h3 className="font-serif text-[18px] font-bold tracking-[0.2em] text-center text-zinc-100 uppercase leading-none drop-shadow-lg mb-1">
              THE
            </h3>
            <h3 className="font-serif text-[21px] font-extrabold tracking-[0.12em] text-center text-[#ff3333] uppercase leading-none mb-1 shadow-sm">
              GIRL
            </h3>
            <span className="font-mono text-[9px] tracking-[0.3em] font-light text-neutral-400 lowercase italic my-0.5">on the</span>
            <h3 className="font-serif text-[21px] font-bold tracking-[0.1em] text-[#ffd200] text-center leading-none uppercase drop-shadow-md">
              TRAIN
            </h3>
          </div>

          <div className="z-10 flex flex-col items-center pb-2">
            <span className="font-sans text-[11px] font-medium tracking-[0.2em] text-zinc-400 uppercase text-center font-bold">{author}</span>
          </div>
          {pagesEdge}
        </div>
      );

    default:
      return (
        <div className={`${cardBaseStyle} bg-slate-800 text-white`}>
          {spineLine}
          <div className="m-auto text-center">
            <p className="font-bold text-lg">{title}</p>
            <p className="text-xs text-neutral-400">{author}</p>
          </div>
        </div>
      );
  }
};
