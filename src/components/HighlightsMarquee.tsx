import React from 'react';

const MARQUEE_ITEMS = [
  'Keratin & Cysteine Therapy',
  'HD Bridal Make Up',
  'O3+ Clinical Facials',
  'Nanoplastia Smoothing',
  'Garra Rufa Fish Spa',
  'Precision Haircuts',
  'RICA Waxing & De-Tan',
  'Luxury Manicure & Pedicure',
  'Est. 2017 · Kavoor, Mangalore'
];

export const HighlightsMarquee: React.FC = () => {
  const repeated = [...MARQUEE_ITEMS, ...MARQUEE_ITEMS];

  return (
    <section
      aria-label="Salon Highlights"
      className="relative z-10 w-full overflow-hidden bg-zinc-950 text-zinc-100 border-y border-zinc-800 py-3.5 select-none group"
    >
      <div className="pointer-events-none absolute inset-y-0 left-0 w-16 sm:w-28 bg-gradient-to-r from-zinc-950 to-transparent z-10" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-16 sm:w-28 bg-gradient-to-l from-zinc-950 to-transparent z-10" />

      <div className="flex w-max animate-marquee group-hover:[animation-play-state:paused]">
        {repeated.map((item, idx) => (
          <div
            key={`${item}-${idx}`}
            className="flex items-center gap-6 px-6 text-[11px] sm:text-xs font-sans uppercase tracking-[0.2em] font-semibold text-zinc-200 whitespace-nowrap"
          >
            <span>{item}</span>
            <span className="w-1.5 h-1.5 rounded-full bg-[#C8A97E] shrink-0" aria-hidden="true" />
          </div>
        ))}
      </div>
    </section>
  );
};
