import React from 'react';
import { Mail, MapPin, Phone } from 'lucide-react';

export const ContactSection: React.FC = () => {
  return (
    <section id="contact" className="relative py-24 px-6 sm:px-10 lg:px-16">
      <div className="relative max-w-[1440px] mx-auto grid gap-10 xl:grid-cols-[0.9fr_0.7fr] items-center">
        <div>
          <p className="text-sm uppercase tracking-[0.3em] text-[#22c55e]/90 mb-3">Get in touch</p>
          <h2 className="text-4xl sm:text-5xl font-extrabold text-white max-w-3xl">Questions or feedback? Our team is ready to help.</h2>
          <p className="mt-6 text-base text-zinc-400 leading-8 max-w-2xl">Reach out for partnership inquiries, support requests, or to learn how BookFlix can fit your reading lifestyle. We respond quickly with thoughtful, human support.</p>
        </div>

        <div className="rounded-[3rem] border border-white/10 bg-[#0d1410]/95 p-10 shadow-[0_30px_90px_rgba(0,0,0,0.24)]">
          <div className="mb-8 rounded-3xl border border-white/10 bg-[#101618]/95 p-6">
            <div className="flex items-center gap-4 mb-4 text-[#22c55e]">
              <Mail className="w-5 h-5" />
              <span className="text-sm font-semibold">support@bookflix.com</span>
            </div>
            <div className="flex items-center gap-4 mb-4 text-zinc-300">
              <MapPin className="w-5 h-5 text-[#22c55e]" />
              <span className="text-sm">Remote headquarters, global service.</span>
            </div>
            <div className="flex items-center gap-4 text-zinc-300">
              <Phone className="w-5 h-5 text-[#22c55e]" />
              <span className="text-sm">+1 (800) 555-BOOK</span>
            </div>
          </div>
          <form className="space-y-4">
            <input type="text" placeholder="Your name" className="w-full rounded-2xl border border-white/10 bg-[#08110d] px-5 py-4 text-white placeholder:text-zinc-500 focus:outline-none focus:ring-2 focus:ring-[#22c55e]/40" />
            <input type="email" placeholder="Your email" className="w-full rounded-2xl border border-white/10 bg-[#08110d] px-5 py-4 text-white placeholder:text-zinc-500 focus:outline-none focus:ring-2 focus:ring-[#22c55e]/40" />
            <textarea placeholder="How can we help?" rows={5} className="w-full rounded-2xl border border-white/10 bg-[#08110d] px-5 py-4 text-white placeholder:text-zinc-500 focus:outline-none focus:ring-2 focus:ring-[#22c55e]/40" />
            <button type="submit" className="inline-flex w-full items-center justify-center rounded-full bg-[#22c55e] px-6 py-4 text-sm font-semibold uppercase tracking-[0.12em] text-black transition hover:bg-[#16a34a] shadow-[0_18px_45px_rgba(34,197,94,0.18)]">Send message</button>
          </form>
        </div>
      </div>
    </section>
  );
};