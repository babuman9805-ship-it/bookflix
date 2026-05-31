import React from 'react';

const plans = [
  {
    name: 'Basic',
    price: '$9',
    period: '/mo',
    highlights: ['Unlimited reading', 'Basic recommendations', 'Standard library access'],
    popular: false,
  },
  {
    name: 'Premium',
    price: '$19',
    period: '/mo',
    highlights: ['Offline downloads', 'Smart recommendations', 'Premium book collections', 'Priority support'],
    popular: true,
  },
  {
    name: 'Pro',
    price: '$29',
    period: '/mo',
    highlights: ['Team reading mode', 'Exclusive releases', 'Advanced analytics', 'Early access drops'],
    popular: false,
  },
];

export const Pricing: React.FC = () => {
  return (
    <section id="pricing" className="relative py-24 px-6 sm:px-10 lg:px-16">
      <div className="relative max-w-[1440px] mx-auto text-center">
        <div className="mb-12">
          <p className="text-sm uppercase tracking-[0.3em] text-[#22c55e]/90 mb-3">Pricing plans</p>
          <h2 className="text-4xl sm:text-5xl font-extrabold text-white max-w-3xl mx-auto">Choose a plan that fits your reading rhythm.</h2>
        </div>

        <div className="grid gap-6 xl:grid-cols-3">
          {plans.map((plan) => (
            <div key={plan.name} className={`relative rounded-[32px] border border-white/10 p-8 bg-[#0d1210]/95 shadow-[0_25px_80px_rgba(0,0,0,0.24)] transition-transform hover:-translate-y-2 ${plan.popular ? 'ring-1 ring-[#22c55e]/30 shadow-[0_32px_100px_rgba(34,197,94,0.14)]' : ''}`}>
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 rounded-full bg-[#22c55e] px-4 py-2 text-[11px] uppercase tracking-[0.3em] text-black font-bold shadow-[0_10px_30px_rgba(34,197,94,0.2)]">
                  Most Popular
                </div>
              )}
              <h3 className="text-2xl font-semibold text-white mb-4">{plan.name}</h3>
              <div className="mb-8 flex items-baseline justify-center gap-2 text-white">
                <span className="text-5xl font-extrabold">{plan.price}</span>
                <span className="text-sm text-zinc-400">{plan.period}</span>
              </div>
              <ul className="mb-10 space-y-4 text-sm text-zinc-300">
                {plan.highlights.map((item) => (
                  <li key={item} className="flex gap-3 items-start">
                    <span className="mt-1 block h-2 w-2 rounded-full bg-[#22c55e]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <button className="w-full rounded-full bg-[#22c55e] px-6 py-4 text-sm font-semibold uppercase tracking-[0.12em] text-black transition hover:bg-[#16a34a] shadow-[0_18px_45px_rgba(34,197,94,0.18)]">
                Choose Plan
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};