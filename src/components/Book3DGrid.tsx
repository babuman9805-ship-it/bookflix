import React from 'react';
import { BookCover } from './BookCover';

export const Book3DGrid: React.FC = () => {
  return (
    <div id="book-grid-wrapper" className="absolute right-0 top-1/2 -translate-y-1/2 w-full md:w-[54%] h-[90%] md:h-[110%] flex items-center justify-center z-10 pointer-events-none origin-right">
      
      {/* 3D Perspective Plane wrapper - allows pointers inside for interactive hovering but clicks don't block layout */}
      <div className="book-perspective w-[100%] max-w-[720px] aspect-[4/3] relative flex items-center justify-center pointer-events-auto">
        
        {/* Tilted container with shadows and glowing green ambient lighting behind */}
        <div className="book-tilt w-full h-full grid grid-cols-3 gap-5 md:gap-7 p-6 md:p-8 rounded-2xl relative select-none">
          
          {/* Column 1 */}
          <div className="flex flex-col gap-5 md:gap-7 -translate-y-10">
            {/* The Silent Patient: Alex Michaelides */}
            <div className="aspect-[3/4.4] w-full relative group transform transition-all duration-300 opacity-60 hover:opacity-100 scale-95 hover:scale-100">
              <BookCover
                id="silent-patient"
                title="The Silent Patient"
                author="ALEX MICHAELIDES"
                coverStyle="silent"
              />
            </div>

            {/* The Midnight Library: Matt Haig */}
            <div className="aspect-[3/4.4] w-full relative group transform transition-all duration-300 scale-100 shadow-2xl">
              <BookCover
                id="midnight-library"
                title="THE MIDNIGHT LIBRARY"
                author="MATT HAIG"
                coverStyle="midnight"
              />
              {/* Highlight badge for the central element */}
              <div className="absolute -top-2 -right-2 bg-[#22c55e] text-black font-sans text-[9px] font-black tracking-widest px-2 py-0.5 rounded shadow-lg pointer-events-none z-30 uppercase opacity-0 group-hover:opacity-100 transition-opacity">
                POPULAR
              </div>
            </div>

            {/* The Hobbit: J.R.R. Tolkien */}
            <div className="aspect-[3/4.4] w-full relative group transform transition-all duration-300 opacity-60 hover:opacity-100 scale-95 hover:scale-100">
              <BookCover
                id="hobbit"
                title="THE HOBBIT"
                author="J.R.R. TOLKIEN"
                coverStyle="hobbit"
              />
            </div>
          </div>

          {/* Column 2 */}
          <div className="flex flex-col gap-5 md:gap-7 translate-y-4">
            {/* The Alchemist: Paulo Coelho */}
            <div className="aspect-[3/4.4] w-full relative group transform transition-all duration-300 opacity-80 hover:opacity-100 scale-95 hover:scale-100">
              <BookCover
                id="alchemist"
                title="THE ALCHEMIST"
                author="PAULO COELHO"
                coverStyle="alchemist"
              />
            </div>

            {/* Atomic Habits: James Clear */}
            <div className="aspect-[3/4.4] w-full relative group transform transition-all duration-300 scale-100 shadow-2xl">
              <BookCover
                id="atomic-habits"
                title="Atomic Habits"
                author="James Clear"
                coverStyle="atomic"
              />
              <div className="absolute -top-2 -right-2 bg-[#22c55e] text-black font-sans text-[9px] font-black tracking-widest px-2 py-0.5 rounded shadow-lg pointer-events-none z-30 uppercase opacity-0 group-hover:opacity-100 transition-opacity">
                MUST READ
              </div>
            </div>

            {/* The Four Winds: Kristin Hannah */}
            <div className="aspect-[3/4.4] w-full relative group transform transition-all duration-300 opacity-70 hover:opacity-100 scale-95 hover:scale-100">
              <BookCover
                id="four-winds"
                title="THE FOUR WINDS"
                author="KRISTIN HANNAH"
                coverStyle="fourwinds"
              />
            </div>
          </div>

          {/* Column 3 */}
          <div className="flex flex-col gap-5 md:gap-7 translate-y-16">
            {/* Think and Grow Rich: Napoleon Hill */}
            <div className="aspect-[3/4.4] w-full relative group transform transition-all duration-300 opacity-60 hover:opacity-100 scale-95 hover:scale-100">
              <BookCover
                id="think-grow-rich"
                title="THINK AND GROW RICH"
                author="NAPOLEON HILL"
                coverStyle="think"
              />
            </div>

            {/* It Ends With Us: Colleen Hoover */}
            <div className="aspect-[3/4.4] w-full relative group transform transition-all duration-300 scale-100 shadow-2xl">
              <BookCover
                id="ends-with-us"
                title="IT ENDS WITH US"
                author="COLLEEN HOOVER"
                coverStyle="ends"
              />
              <div className="absolute -top-2 -right-2 bg-[#22c55e] text-black font-sans text-[9px] font-black tracking-widest px-2 py-0.5 rounded shadow-lg pointer-events-none z-30 uppercase opacity-0 group-hover:opacity-100 transition-opacity">
                TRENDING
              </div>
            </div>

            {/* Rich Dad Poor Dad: Robert Kiyosaki */}
            <div className="aspect-[3/4.4] w-full relative group transform transition-all duration-300 opacity-70 hover:opacity-100 scale-95 hover:scale-100">
              <BookCover
                id="rich-dad-poor-dad"
                title="RICH DAD POOR DAD"
                author="ROBERT T. KIYOSAKI"
                coverStyle="richdad"
              />
            </div>

            {/* The Girl on the Train: Paula Hawkins */}
            <div className="aspect-[3/4.4] w-full relative group transform transition-all duration-300 opacity-40 hover:opacity-100 scale-90 hover:scale-95">
              <BookCover
                id="girl-train"
                title="THE GIRL ON THE TRAIN"
                author="PAULA HAWKINS"
                coverStyle="girl"
              />
            </div>
          </div>

        </div>
      </div>
      
    </div>
  );
};
