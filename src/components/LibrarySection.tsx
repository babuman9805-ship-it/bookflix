import React from 'react';
import { Bookmark, LayoutGrid } from 'lucide-react';

export const LibrarySection: React.FC = () => {
  return (
    <section id="my-library" className="relative py-24 px-6 sm:px-10 lg:px-16 bg-[#060808]/90">
      <div className="relative max-w-[1440px] mx-auto grid gap-10 xl:grid-cols-[0.9fr_0.7fr] items-center">
        <div>
          <p className="text-sm uppercase tracking-[0.3em] text-[#22c55e]/90 mb-3">My Library</p>
          <h2 className="text-4xl sm:text-5xl font-extrabold text-white max-w-3xl">Keep all your discoveries and saved favorites in one cinematic shelf.</h2>
          <p className="mt-6 text-base text-zinc-400 leading-8 max-w-2xl">Your personal library syncs across devices, remembers your picks, and helps you organize books into lists for every mood and project.</p>
          <div className="mt-10 grid gap-4 sm:grid-cols-2">
            <div className="rounded-3xl border border-white/10 bg-[#111916]/95 p-6">
              <div className="inline-flex items-center justify-center h-12 w-12 rounded-2xl bg-[#22c55e]/10 text-[#22c55e] mb-4">
                <Bookmark className="w-5 h-5" />
              </div>
              <p className="text-sm text-zinc-300 leading-7">Bookmark each chapter, track reading status, and reopen where you left off instantly.</p>
            </div>
            <div className="rounded-3xl border border-white/10 bg-[#111916]/95 p-6">
              <div className="inline-flex items-center justify-center h-12 w-12 rounded-2xl bg-[#22c55e]/10 text-[#22c55e] mb-4">
                <LayoutGrid className="w-5 h-5" />
              </div>
              <p className="text-sm text-zinc-300 leading-7">Organize books in custom lists, personalize your shelf, and revisit favorites with a single tap.</p>
            </div>
          </div>
        </div>

        <div className="rounded-[3rem] border border-white/10 bg-[#0d1410]/95 p-10 shadow-[0_30px_90px_rgba(0,0,0,0.24)]">
          <div className="rounded-[2rem] bg-[#09100d]/95 p-7 shadow-[inset_0_0_40px_rgba(34,197,94,0.06)]">
            <p className="text-sm uppercase tracking-[0.3em] text-[#22c55e]/80 mb-5">Recently saved</p>
            <div className="space-y-4">
              <div className="rounded-3xl border border-white/10 bg-[#101718]/95 p-4">
                <h3 className="text-lg font-semibold text-white">Emerald City Dream</h3>
                <p className="text-sm text-zinc-400 mt-1">Smart recommendations are waiting in your queue.</p>
              </div>
              <div className="rounded-3xl border border-white/10 bg-[#101718]/95 p-4">
                <h3 className="text-lg font-semibold text-white">The Midnight Library</h3>
                <p className="text-sm text-zinc-400 mt-1">Resume exactly where you paused with one tap.</p>
              </div>
              <div className="rounded-3xl border border-white/10 bg-[#101718]/95 p-4">
                <h3 className="text-lg font-semibold text-white">Legacy of the Stars</h3>
                <p className="text-sm text-zinc-400 mt-1">Organize your favorite worlds into custom lists.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};