import React from 'react';
import { ValueProps } from './ValueProps';
import { Play } from 'lucide-react';

export const HeroContent: React.FC = () => {
  return (
    <div id="hero-left-content" className="flex flex-col justify-center items-center h-full max-w-[505px] lg:max-w-[720px] z-20 relative px-6 md:px-12 pt-28 pb-12 md:py-0">
      
      {/* Subheading tag line */}
      <div id="hero-tagline" className="w-full text-center font-sans font-black text-[12px] md:text-[13px] tracking-[0.25em] text-[#22c55e] uppercase mb-4 select-none">
        BOOKS • STORIES • ENDLESS WORLDS
      </div>

      {/* Main Headline */}
      <h1 id="hero-headline" className="font-sans font-extrabold text-[40px] sm:text-[50px] md:text-[60px] lg:text-[68px] leading-[1.08] tracking-tight text-white mb-6 select-none">
        Unlimited Books
        <span className="block whitespace-nowrap text-[#22c55e] py-1 filter drop-shadow-[0_4px_16px_rgba(34,197,94,0.15)]">
          One Unforgettable Story
        </span>
      </h1>

      {/* Descriptive Paragraph */}
      <p id="hero-description" className="font-sans text-[16px] md:text-[18px] font-medium text-zinc-400 leading-relaxed max-w-[480px] mb-8 md:mb-10">
        Premium reading experience with thousands of books across multiple genres.
      </p>

      {/* CTA action buttons */}
      <div id="hero-cta-buttons" className="flex flex-row flex-wrap items-center gap-4 w-full mb-12">
        <button 
          id="btn-start-reading" 
          className="px-8 py-4 bg-[#21b756] hover:bg-[#1fa14c] text-white font-bold text-[15px] tracking-wide rounded-[8px] transition-all cursor-pointer shadow-lg shadow-[#21b756]/20 active:scale-95 hover:scale-[1.02]"
        >
          Start Reading
        </button>

        <button 
          id="btn-explore-books" 
          className="px-8 py-4 border border-white/20 hover:border-white/50 bg-black/40 text-white font-bold text-[15px] tracking-wide rounded-[8px] flex items-center justify-center gap-3 transition-all cursor-pointer hover:bg-white/10 active:scale-95"
        >
          {/* Small filled play icon helper */}
          <Play fill="white" className="w-4.5 h-4.5 text-white" />
          Explore Library
        </button>
      </div>

      {/* Value Propositions */}
      <ValueProps />
    </div>
  );
};
