import React, { useState } from 'react';
import { Search } from 'lucide-react';

const navItems = ['Home', 'Categories', 'Trending', 'New Releases', 'My Library', 'Pricing', 'About', 'Contact'];

export const Navbar: React.FC = () => {
  const [activeItem, setActiveItem] = useState('Home');

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 w-full bg-black/75 backdrop-blur-xl border-b border-white/10 shadow-[0_10px_40px_rgba(0,0,0,0.4)]">
      <div className="mx-auto flex max-w-[1440px] items-center justify-between px-6 py-3 md:px-12">
        <a href="#home" className="flex items-center transition hover:text-[#a7f3d0]">
          <img src="/bookflix.png" alt="BookFlix logo" className="h-10 w-auto" />
        </a>

        <div className="hidden xl:flex items-center gap-8">
          {navItems.map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase().replace(/\s+/g, '-')}`}
              className={`text-sm font-semibold tracking-wide transition ${activeItem === item ? 'text-white' : 'text-zinc-400 hover:text-white'}`}
              onClick={() => setActiveItem(item)}
            >
              {item}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-4">
          <button
            type="button"
            className="rounded-full border border-white/10 bg-white/5 p-2 text-zinc-300 transition hover:bg-white/10 hover:text-white"
            aria-label="Search"
          >
            <Search className="w-5 h-5" />
          </button>

          <button type="button" className="rounded-full border border-flix-green/30 bg-[#22c55e]/10 px-5 py-2 text-sm font-semibold text-[#d9f99d] transition hover:bg-[#22c55e]/20">
            Login
          </button>

          <button type="button" className="rounded-full bg-[#22c55e] px-5 py-2 text-sm font-semibold text-black shadow-[0_18px_45px_rgba(34,197,94,0.18)] transition hover:bg-[#16a34a]">
            Sign Up
          </button>
        </div>
      </div>
    </nav>
  );
};
