import React from 'react';
import { Mail } from 'lucide-react';

export const Newsletter: React.FC = () => {
  return (
    <section id="newsletter" className="relative py-24 px-6 sm:px-10 lg:px-16">
      <div className="relative max-w-[1440px] mx-auto">
        <div className="rounded-[3rem] border border-white/10 bg-[#0d1410]/95 p-10 shadow-[0_30px_90px_rgba(0,0,0,0.2)] overflow-hidden">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(34,197,94,0.16),transparent_40%)] pointer-events-none" />
          <div className="relative grid gap-8 lg:grid-cols-[1.2fr_0.8fr] items-center">
            <div>
              <p className="text-sm uppercase tracking-[0.3em] text-[#22c55e]/90 mb-4">Stay updated</p>
              <h2 className="text-4xl sm:text-5xl font-extrabold text-white max-w-xl">Never miss your next favorite book.</h2>
              <p className="mt-4 text-base text-zinc-400 leading-7 max-w-xl">Subscribe to receive curated book drops, exclusive previews, and premium recommendations.</p>
            </div>
            <div className="relative">
              <div className="rounded-[2rem] border border-[#22c55e]/20 bg-[#09100d]/95 p-6 shadow-[inset_0_0_50px_rgba(34,197,94,0.08)]">
                <label htmlFor="newsletter-email" className="text-sm font-semibold text-zinc-300 mb-3 block">Email address</label>
                <div className="flex flex-col sm:flex-row gap-4">
                  <input
                    id="newsletter-email"
                    type="email"
                    placeholder="you@example.com"
                    className="flex-1 rounded-2xl border border-white/10 bg-[#08110d] px-5 py-4 text-white placeholder:text-zinc-500 focus:outline-none focus:ring-2 focus:ring-[#22c55e]/40"
                  />
                  <button className="inline-flex items-center justify-center rounded-2xl bg-[#22c55e] px-6 py-4 text-sm font-semibold uppercase tracking-[0.12em] text-black transition hover:bg-[#16a34a] shadow-[0_18px_45px_rgba(34,197,94,0.18)]">
                    <Mail className="w-4 h-4" />
                    Subscribe
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};