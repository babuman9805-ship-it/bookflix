import React from 'react';

export const AboutSection: React.FC = () => {
  return (
    <section id="about" className="relative py-24 px-6 sm:px-10 lg:px-16 bg-[#060808]/90">
      <div className="relative max-w-[1440px] mx-auto grid gap-10 xl:grid-cols-[0.9fr_0.7fr] items-center">
        <div>
          <p className="text-sm uppercase tracking-[0.3em] text-[#22c55e]/90 mb-3">About BookFlix</p>
          <h2 className="text-4xl sm:text-5xl font-extrabold text-white max-w-3xl">A cinematic reading platform that brings premium book discovery to life.</h2>
          <p className="mt-6 text-base text-zinc-400 leading-8 max-w-2xl">BookFlix blends elegant interface design, curated recommendations, and immersive reader previews so every story feels urgent and unforgettable. Our dark luxury aesthetic and polished motion create a reading world with the depth of streaming platforms and the soul of great literature.</p>
        </div>

        <div className="rounded-[3rem] border border-white/10 bg-[#111916]/95 p-10 shadow-[0_30px_90px_rgba(0,0,0,0.24)]">
          <div className="mb-6 rounded-3xl bg-[#0d140f]/95 p-6 shadow-[inset_0_0_40px_rgba(34,197,94,0.08)]">
            <h3 className="text-xl font-semibold text-white mb-3">Our mission</h3>
            <p className="text-sm text-zinc-300 leading-7">To make book discovery feel as thrilling and effortless as streaming your next favorite show.</p>
          </div>
          <div className="grid gap-5">
            <div className="rounded-3xl border border-white/10 bg-[#0f1712]/95 p-5">
              <p className="text-sm text-zinc-400">Curated collections tailored to every reading mood.</p>
            </div>
            <div className="rounded-3xl border border-white/10 bg-[#0f1712]/95 p-5">
              <p className="text-sm text-zinc-400">Fast, frictionless search and library management.</p>
            </div>
            <div className="rounded-3xl border border-white/10 bg-[#0f1712]/95 p-5">
              <p className="text-sm text-zinc-400">A premium platform built for readers who crave style and substance.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};