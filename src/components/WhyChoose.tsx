import React from 'react';
import { Star, Globe2, Sparkles, Download, Heart, Bookmark } from 'lucide-react';

const reasons = [
  { title: 'Thousands of books', description: 'Premium library with every genre from modern novels to timeless classics.', icon: Star },
  { title: 'Read anywhere', description: 'Seamless experience across mobile, tablet, and desktop.', icon: Globe2 },
  { title: 'Smart recommendations', description: 'AI-powered suggestions tailor every list to your taste.', icon: Sparkles },
  { title: 'Offline access', description: 'Save favorite books and read even when you are offline.', icon: Download },
  { title: 'Save favorites', description: 'Bookmark the stories you love and pick up where you left off.', icon: Bookmark },
  { title: 'Personal library', description: 'Curate your own collection, lists, and reading goals.', icon: Heart },
];

export const WhyChoose: React.FC = () => {
  return (
    <section id="why" className="relative py-24 px-6 sm:px-10 lg:px-16">
      <div className="relative max-w-[1440px] mx-auto">
        <div className="mb-12 text-center">
          <p className="text-sm uppercase tracking-[0.3em] text-[#22c55e]/90 mb-3">Why BookFlix</p>
          <h2 className="text-4xl sm:text-5xl font-extrabold text-white max-w-3xl mx-auto">Designed for readers who expect a premium, cinematic experience.</h2>
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          {reasons.map((reason) => {
            const Icon = reason.icon;
            return (
              <div key={reason.title} className="group rounded-[30px] border border-white/10 bg-[#111618]/85 backdrop-blur-xl p-7 shadow-[0_20px_60px_rgba(0,0,0,0.25)] transition-all hover:-translate-y-2 hover:border-[#22c55e]/30 hover:shadow-[0_25px_75px_rgba(34,197,94,0.14)]">
                <div className="mb-5 inline-flex items-center justify-center h-14 w-14 rounded-3xl bg-[#22c55e]/10 text-[#22c55e] shadow-[0_0_30px_rgba(34,197,94,0.12)] transition-all group-hover:bg-[#22c55e]/15">
                  <Icon className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-semibold text-white mb-3">{reason.title}</h3>
                <p className="text-sm text-zinc-400 leading-6">{reason.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};