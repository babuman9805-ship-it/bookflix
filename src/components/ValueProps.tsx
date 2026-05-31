import React from 'react';
import { BookOpen, Tablet, Bookmark } from 'lucide-react';

export const ValueProps: React.FC = () => {
  return (
    <div id="hero-value-props" className="flex flex-col sm:flex-row flex-wrap items-start md:items-center gap-6 sm:gap-10 pt-8 border-t border-white/5 w-full">
      {/* Prop 1 */}
      <div id="prop-bestsellers" className="flex items-center gap-4 group">
        <div className="w-12 h-12 rounded-full border border-[#22c55e]/30 flex items-center justify-center bg-[#22c55e]/5 text-[#22c55e] transition-all group-hover:border-[#22c55e]/60 group-hover:bg-[#22c55e]/10 group-hover:shadow-[0_0_15px_rgba(34,197,94,0.15)] flex-shrink-0">
          <BookOpen className="w-5 h-5" />
        </div>
        <div className="flex flex-col">
          <span className="font-sans text-[14px] font-bold text-white tracking-wide">
            Thousands of Books
          </span>
          <span className="font-sans text-[12px] text-zinc-400 font-medium leading-normal max-w-[160px] mt-0.5">
            From bestsellers to hidden gems.
          </span>
        </div>
      </div>

      {/* Prop 2 */}
      <div id="prop-read-anywhere" className="flex items-center gap-4 group">
        <div className="w-12 h-12 rounded-full border border-[#22c55e]/30 flex items-center justify-center bg-[#22c55e]/5 text-[#22c55e] transition-all group-hover:border-[#22c55e]/60 group-hover:bg-[#22c55e]/10 group-hover:shadow-[0_0_15px_rgba(34,197,94,0.15)] flex-shrink-0">
          <Tablet className="w-5 h-5" />
        </div>
        <div className="flex flex-col">
          <span className="font-sans text-[14px] font-bold text-white tracking-wide">
            Read Anywhere
          </span>
          <span className="font-sans text-[12px] text-zinc-400 font-medium leading-normal max-w-[160px] mt-0.5">
            On any device, anytime.
          </span>
        </div>
      </div>

      {/* Prop 3 */}
      <div id="prop-add-list" className="flex items-center gap-4 group">
        <div className="w-12 h-12 rounded-full border border-[#22c55e]/30 flex items-center justify-center bg-[#22c55e]/5 text-[#22c55e] transition-all group-hover:border-[#22c55e]/60 group-hover:bg-[#22c55e]/10 group-hover:shadow-[0_0_15px_rgba(34,197,94,0.15)] flex-shrink-0">
          <Bookmark className="w-5 h-5" />
        </div>
        <div className="flex flex-col">
          <span className="font-sans text-[14px] font-bold text-white tracking-wide">
            Add to Your List
          </span>
          <span className="font-sans text-[12px] text-zinc-400 font-medium leading-normal max-w-[160px] mt-0.5">
            Save books you love and read later.
          </span>
        </div>
      </div>
    </div>
  );
};
