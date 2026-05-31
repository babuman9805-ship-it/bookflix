import React from 'react';
import { Globe, Feather, HeartPulse, ShieldCheck, Sparkles, BookOpen, Globe2, Cpu } from 'lucide-react';

const categories = [
  { name: 'Fiction', icon: Feather, accent: 'from-[#115e20] via-[#163c24]' },
  { name: 'Mystery', icon: ShieldCheck, accent: 'from-[#113d1b] via-[#142a22]' },
  { name: 'Horror', icon: Sparkles, accent: 'from-[#1f2937] via-[#111827]' },
  { name: 'Biography', icon: BookOpen, accent: 'from-[#1b2924] via-[#19212d]' },
  { name: 'Romance', icon: HeartPulse, accent: 'from-[#331a22] via-[#1e1219]' },
  { name: 'Fantasy', icon: Globe, accent: 'from-[#0a2c28] via-[#071418]' },
  { name: 'Medical', icon: Globe2, accent: 'from-[#112c31] via-[#08171a]' },
  { name: 'Technology', icon: Cpu, accent: 'from-[#12232e] via-[#08121b]' },
  { name: 'History', icon: ShieldCheck, accent: 'from-[#2a2114] via-[#14100e]' },
  { name: 'Self-help', icon: Sparkles, accent: 'from-[#1a2c22] via-[#081517]' },
];

export const Categories: React.FC = () => {
  return (
    <section id="categories" className="relative py-24 px-6 sm:px-10 lg:px-16">
      <div className="relative max-w-[1440px] mx-auto">
        <div className="mb-12 text-center">
          <p className="text-sm uppercase tracking-[0.3em] text-[#22c55e]/90 mb-3">Browse Genres</p>
          <h2 className="text-4xl sm:text-5xl font-extrabold text-white max-w-3xl mx-auto">Explore curated categories designed for every mood and moment.</h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-5 gap-6">
          {categories.map((category) => {
            const Icon = category.icon;
            return (
              <div key={category.name} className={`group rounded-[28px] overflow-hidden border border-white/10 bg-[#0f1410]/90 p-6 shadow-[0_20px_70px_rgba(0,0,0,0.25)] transition-all hover:-translate-y-2 hover:border-[#22c55e]/40 hover:shadow-[0_30px_90px_rgba(34,197,94,0.18)]`}>
                <div className={`w-14 h-14 rounded-2xl flex items-center justify-center bg-gradient-to-br ${category.accent} text-[#22c55e] shadow-[inset_0_0_18px_rgba(34,197,94,0.18)] mb-6 transition-all group-hover:scale-105`}>
                  <Icon className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-semibold text-white mb-2">{category.name}</h3>
                <p className="text-sm text-zinc-400 leading-6">Carefully selected books, themes, and stories for your next deep dive.</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};