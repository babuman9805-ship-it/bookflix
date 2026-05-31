import React, { useState } from 'react';

const faqs = [
  { question: 'Can I read offline?', answer: 'Yes. Download books to your personal library and access them without an internet connection.' },
  { question: 'What devices are supported?', answer: 'BookFlix works seamlessly on desktop, tablet, and mobile browsers with responsive reader layouts.' },
  { question: 'Is there a free trial?', answer: 'Enjoy a 14-day free trial on Premium when you sign up, with no commitment to continue.' },
  { question: 'How does personalization work?', answer: 'Our recommendation engine learns from your reading habits and suggests books that match your taste.' },
];

export const FAQ: React.FC = () => {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section id="faq" className="relative py-24 px-6 sm:px-10 lg:px-16">
      <div className="relative max-w-[1440px] mx-auto">
        <div className="mb-12 text-center">
          <p className="text-sm uppercase tracking-[0.3em] text-[#22c55e]/90 mb-3">Frequently asked</p>
          <h2 className="text-4xl sm:text-5xl font-extrabold text-white max-w-3xl mx-auto">Questions readers ask before they dive in.</h2>
        </div>

        <div className="grid gap-4">
          {faqs.map((faq, index) => {
            const isOpen = index === openIndex;
            return (
              <button
                key={faq.question}
                type="button"
                onClick={() => setOpenIndex(isOpen ? -1 : index)}
                className={`group w-full text-left rounded-[28px] border border-white/10 bg-[#101418]/95 px-6 py-6 transition-all ${isOpen ? 'shadow-[0_25px_80px_rgba(34,197,94,0.18)]' : 'hover:border-[#22c55e]/30 hover:bg-[#131a17]/95'}`}>
                <div className="flex items-center justify-between gap-4">
                  <span className="text-lg font-semibold text-white">{faq.question}</span>
                  <span className={`text-[#22c55e] font-bold text-2xl transition-transform duration-300 ${isOpen ? 'rotate-45' : ''}`}>{isOpen ? '-' : '+'}</span>
                </div>
                {isOpen && <p className="mt-4 text-sm text-zinc-400 leading-7">{faq.answer}</p>}
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
};