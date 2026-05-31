import React from 'react';
import { Instagram, Twitter, Facebook, Linkedin } from 'lucide-react';

const links = ['Home', 'Categories', 'Trending', 'New Releases', 'My Library', 'Pricing', 'About', 'Contact'];

export const Footer: React.FC = () => {
  return (
    <footer className="relative border-t border-white/10 bg-[#090c0b]/95 py-12 px-6 sm:px-10 lg:px-16">
      <div className="relative max-w-[1440px] mx-auto grid gap-10 lg:grid-cols-[1.5fr_1fr_1fr]">
        <div>
          <div className="flex items-center gap-3 mb-4">
            <div className="h-11 w-11 rounded-2xl bg-[#22c55e]/10 flex items-center justify-center text-[#22c55e] font-black text-xl">B</div>
            <div>
              <p className="text-2xl font-extrabold text-white">BookFlix</p>
              <p className="text-sm text-zinc-500">Premium book discovery built for readers.</p>
            </div>
          </div>
          <p className="text-sm text-zinc-400 max-w-sm">Cinematic reading, thoughtful recommendations, and a premium interface designed for book lovers.</p>
        </div>

        <div>
          <h3 className="text-sm uppercase tracking-[0.25em] text-zinc-500 mb-5">Explore</h3>
          <div className="grid gap-3 text-sm text-zinc-400">
            {links.map((link) => (
              <a key={link} href={`#${link.toLowerCase().replace(/\s+/g, '-')}`} className="transition hover:text-white">{link}</a>
            ))}
          </div>
        </div>

        <div>
          <h3 className="text-sm uppercase tracking-[0.25em] text-zinc-500 mb-5">Follow us</h3>
          <div className="flex items-center gap-4 text-[#22c55e]">
            <a href="#" aria-label="Instagram"><Instagram className="w-5 h-5 hover:text-white transition" /></a>
            <a href="#" aria-label="Twitter"><Twitter className="w-5 h-5 hover:text-white transition" /></a>
            <a href="#" aria-label="Facebook"><Facebook className="w-5 h-5 hover:text-white transition" /></a>
            <a href="#" aria-label="LinkedIn"><Linkedin className="w-5 h-5 hover:text-white transition" /></a>
          </div>
        </div>
      </div>

      <div className="mt-12 border-t border-white/10 pt-6 text-sm text-zinc-500 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <p>© 2026 BookFlix. All rights reserved.</p>
        <div className="flex flex-wrap items-center gap-4">
          <a href="#" className="transition hover:text-white">Privacy</a>
          <a href="#" className="transition hover:text-white">Terms</a>
          <a href="#" className="transition hover:text-white">Support</a>
        </div>
      </div>
    </footer>
  );
};