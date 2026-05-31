import React from 'react';
import { Star } from 'lucide-react';

const reviews = [
  {
    name: 'Mina Brooks',
    role: 'Book Curator',
    quote: 'BookFlix feels like a private cinema for readers. The dark interface and rich motion make every recommendation feel premium.',
    rating: 5,
  },
  {
    name: 'Evan Lane',
    role: 'Fantasy Reader',
    quote: 'The discovery flow is addictive, and the reader preview makes deciding what to read effortless. It looks incredible.',
    rating: 4.8,
  },
  {
    name: 'Talia Jensen',
    role: 'Mobile Reader',
    quote: 'I love the offline mode and the smooth edge-to-edge experience. It feels like a luxury reading app.',
    rating: 4.9,
  },
];

export const Testimonials: React.FC = () => {
  return (
    <section id="testimonials" className="relative py-24 px-6 sm:px-10 lg:px-16">
      <div className="relative max-w-[1440px] mx-auto text-center">
        <div className="mb-12">
          <p className="text-sm uppercase tracking-[0.3em] text-[#22c55e]/90 mb-3">Reader Stories</p>
          <h2 className="text-4xl sm:text-5xl font-extrabold text-white max-w-3xl mx-auto">Trusted by readers looking for a cinematic book discovery experience.</h2>
        </div>

        <div className="grid gap-6 xl:grid-cols-3">
          {reviews.map((review) => (
            <article key={review.name} className="group rounded-[32px] border border-white/10 bg-[#0f1211]/95 p-8 shadow-[0_25px_90px_rgba(0,0,0,0.22)] transition-all hover:-translate-y-2 hover:border-[#22c55e]/30 hover:shadow-[0_30px_100px_rgba(34,197,94,0.16)]">
              <div className="flex items-center gap-4 mb-6">
                <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[#22c55e]/10 text-[#22c55e] text-lg font-black">{review.name[0]}</div>
                <div className="text-left">
                  <p className="font-semibold text-white">{review.name}</p>
                  <p className="text-sm text-zinc-400">{review.role}</p>
                </div>
              </div>
              <p className="text-base leading-8 text-zinc-300 mb-6">“{review.quote}”</p>
              <div className="flex items-center gap-2 text-[#22c55e]">
                {Array.from({ length: 5 }).map((_, index) => (
                  <Star key={index} className={`w-4 h-4 ${index < Math.round(review.rating) ? 'opacity-100' : 'opacity-30'}`} />
                ))}
                <span className="text-sm text-zinc-400">{review.rating.toFixed(1)}</span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};