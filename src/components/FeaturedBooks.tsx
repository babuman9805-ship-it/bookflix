import React from 'react';
import { Star, BookOpen, ArrowRight } from 'lucide-react';

const featuredBooks = [
  { title: 'The Endless Story', author: 'N. K. Sander', genre: 'Fantasy', rating: 4.9, label: 'Trending' },
  { title: 'Neon Nightfall', author: 'Mia Black', genre: 'Sci-Fi', rating: 4.8, label: 'Recommended' },
  { title: 'Green Shadows', author: 'Alex Reed', genre: 'Mystery', rating: 4.7, label: 'Bestseller' },
  { title: 'Pulse of the City', author: 'R. Morgan', genre: 'Thriller', rating: 4.8, label: 'New Release' },
  { title: 'The Quiet Bridge', author: 'E. Hartman', genre: 'Drama', rating: 4.6, label: 'Editor’s Pick' },
];

export const FeaturedBooks: React.FC = () => {
  return (
    <section id="trending" className="relative py-24 px-6 sm:px-10 lg:px-16 overflow-hidden">
      <div id="new-releases" className="absolute top-0" />
      <div className="absolute inset-x-0 top-0 h-44 bg-gradient-to-b from-[#0b0f0d] to-transparent pointer-events-none" />
      <div className="relative max-w-[1440px] mx-auto">
        <div className="mb-12">
          <p className="text-sm uppercase tracking-[0.3em] text-[#22c55e]/90 mb-3">Featured Books</p>
          <h2 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-white max-w-2xl">Discover the latest premium reads, curated for your next binge.</h2>
        </div>

        <div className="flex gap-5 overflow-x-auto pb-4 snap-x snap-mandatory scrollbar-thin scrollbar-thumb-[#22c55e]/40 scrollbar-track-transparent">
          {featuredBooks.map((book) => (
            <article key={book.title} className="snap-start min-w-[270px] md:min-w-[320px] bg-[#111416]/80 border border-white/10 backdrop-blur-xl rounded-3xl p-6 shadow-[0_20px_80px_rgba(34,197,94,0.08)] transition-transform duration-300 hover:-translate-y-2 hover:shadow-[0_30px_90px_rgba(34,197,94,0.18)]">
              <div className="flex items-center justify-between mb-5">
                <span className="text-xs tracking-[0.25em] uppercase text-[#22c55e] font-semibold">{book.label}</span>
                <div className="flex items-center gap-1 text-amber-300 text-sm">
                  <Star className="w-4 h-4" />
                  {book.rating}
                </div>
              </div>

              <div className="h-[220px] rounded-[28px] bg-gradient-to-br from-[#15221c] via-[#0b1210] to-[#07100f] shadow-inner shadow-black/40 mb-6 flex items-end p-5">
                <div className="text-white">
                  <p className="text-sm uppercase tracking-[0.25em] text-zinc-400 mb-2">{book.genre}</p>
                  <h3 className="text-2xl font-extrabold leading-tight">{book.title}</h3>
                  <p className="mt-2 text-sm text-zinc-400">{book.author}</p>
                </div>
              </div>

              <div className="flex items-center justify-between">
                <button className="inline-flex items-center gap-2 rounded-full border border-[#22c55e]/30 bg-[#22c55e]/10 px-4 py-3 text-sm font-semibold text-[#22c55e] transition hover:bg-[#22c55e]/20">
                  <BookOpen className="w-4 h-4" /> Read
                </button>
                <button className="inline-flex items-center gap-2 text-sm text-white/70 hover:text-white transition">
                  Details <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};