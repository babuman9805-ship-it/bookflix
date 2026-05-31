import React from 'react';
import { Bookmark, BookOpen, Smartphone } from 'lucide-react';

export const ReadingExperience: React.FC = () => {
  return (
    <section id="experience" className="relative py-24 px-6 sm:px-10 lg:px-16 overflow-hidden">
      <div className="absolute inset-0 opacity-20 bg-[radial-gradient(circle_at_center,rgba(34,197,94,0.12),transparent_45%)] pointer-events-none" />
      <div className="relative max-w-[1440px] mx-auto flex flex-col gap-12 xl:flex-row items-center justify-between">
        <div className="w-full xl:w-5/12">
          <p className="text-sm uppercase tracking-[0.3em] text-[#22c55e]/90 mb-3">Reading Experience</p>
          <h2 className="text-4xl sm:text-5xl font-extrabold text-white max-w-xl">Your reader interface feels like the future of book discovery.</h2>
          <p className="mt-5 text-base text-zinc-400 leading-8 max-w-xl">Preview the elegant dark reader, personalized progress tracker, and bookmark flow — all wrapped in cinematic glass and ambient lighting.</p>

          <div className="mt-10 grid gap-4 sm:grid-cols-2">
            <div className="rounded-3xl border border-white/10 bg-[#111418]/90 p-5 shadow-[0_25px_70px_rgba(0,0,0,0.2)]">
              <div className="inline-flex items-center justify-center h-12 w-12 rounded-2xl bg-[#22c55e]/10 text-[#22c55e] mb-4">
                <Bookmark className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-semibold text-white mb-2">Smart bookmarks</h3>
              <p className="text-sm text-zinc-400 leading-6">Jump back to the exact passage you left off, with contextual highlights.</p>
            </div>
            <div className="rounded-3xl border border-white/10 bg-[#111418]/90 p-5 shadow-[0_25px_70px_rgba(0,0,0,0.2)]">
              <div className="inline-flex items-center justify-center h-12 w-12 rounded-2xl bg-[#22c55e]/10 text-[#22c55e] mb-4">
                <BookOpen className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-semibold text-white mb-2">Immersive reader</h3>
              <p className="text-sm text-zinc-400 leading-6">Dark mode reading with ambient glow, subtle depth, and minimalist controls.</p>
            </div>
          </div>
        </div>

        <div className="w-full xl:w-6/12 relative">
          <div className="relative mx-auto max-w-[520px]">
            <div className="absolute -left-10 -top-10 h-28 w-28 rounded-full bg-[#22c55e]/10 blur-3xl" />
            <div className="absolute -right-10 bottom-10 h-28 w-28 rounded-full bg-[#22c55e]/15 blur-3xl" />
            <div className="relative rounded-[3rem] border border-white/10 bg-[#0d1410]/95 shadow-[0_40px_120px_rgba(0,0,0,0.45)] overflow-hidden">
              <div className="flex items-center justify-between px-6 py-5 bg-[#08100c]/90 border-b border-white/10">
                <div>
                  <p className="text-xs uppercase tracking-[0.3em] text-[#22c55e] font-semibold">Now reading</p>
                  <p className="text-sm text-white font-semibold mt-1">The Emerald Code</p>
                </div>
                <div className="rounded-2xl bg-[#0f1c15]/90 px-3 py-2 text-[11px] uppercase tracking-[0.3em] text-[#22c55e] font-bold">22%</div>
              </div>

              <div className="p-6 space-y-6">
                <div className="rounded-3xl bg-[#111916]/90 border border-[#22c55e]/10 p-5 shadow-[inset_0_0_25px_rgba(34,197,94,0.06)]">
                  <div className="mb-4 flex items-center justify-between text-sm text-zinc-400">
                    <span>Chapter 4</span>
                    <span>08:17 min</span>
                  </div>
                  <div className="space-y-3 text-[15px] leading-7 text-zinc-200">
                    <p>“The city was not what the maps had promised. It was darker, wilder, alive with stories waiting behind every door.”</p>
                    <p className="text-[#22c55e]">Favorite quote saved.</p>
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-4 text-center">
                  <div className="rounded-3xl border border-white/10 bg-[#101515]/90 p-4">
                    <span className="block text-sm text-zinc-400">Highlights</span>
                    <span className="mt-2 block text-lg font-semibold text-white">12</span>
                  </div>
                  <div className="rounded-3xl border border-white/10 bg-[#101515]/90 p-4">
                    <span className="block text-sm text-zinc-400">Bookmarks</span>
                    <span className="mt-2 block text-lg font-semibold text-white">8</span>
                  </div>
                  <div className="rounded-3xl border border-white/10 bg-[#101515]/90 p-4">
                    <span className="block text-sm text-zinc-400">Mood</span>
                    <span className="mt-2 block text-lg font-semibold text-[#22c55e]">Cinematic</span>
                  </div>
                </div>
              </div>
            </div>
            <div className="mt-6 rounded-[2.5rem] border border-[#22c55e]/10 bg-[#0f1410]/90 p-4 shadow-[0_20px_60px_rgba(0,0,0,0.25)]">
              <div className="flex items-center gap-3 text-white/80 mb-3">
                <Smartphone className="w-4 h-4 text-[#22c55e]" />
                <span className="text-xs uppercase tracking-[0.3em] font-semibold">Multi-device sync</span>
              </div>
              <div className="grid gap-3 text-sm text-zinc-300">
                <div className="flex items-center justify-between rounded-3xl bg-[#121918]/90 p-3">
                  <span>Mobile</span>
                  <span className="text-[#22c55e]">Active</span>
                </div>
                <div className="flex items-center justify-between rounded-3xl bg-[#121918]/90 p-3">
                  <span>Tablet</span>
                  <span className="text-zinc-400">Paused</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};