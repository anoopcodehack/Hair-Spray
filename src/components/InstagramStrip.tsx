import React from 'react';
import { motion } from 'motion/react';
import { Instagram, ArrowUpRight } from 'lucide-react';
import { SALON_INFO, hair7, hair8, hair9, hair2 } from '../data/salonData';
import { useLanguage } from '../context/LanguageContext';

const SHOWCASE_POSTS = [
  {
    id: 'ig-1',
    image: hair7,
    label: 'Keratin & Cysteine Finish',
    tag: 'Hair Therapy'
  },
  {
    id: 'ig-2',
    image: hair9,
    label: 'Men’s Modern Fade & Grooming',
    tag: 'Men’s Styling'
  },
  {
    id: 'ig-3',
    image: hair8,
    label: 'Kids & Juniors Precision Cut',
    tag: 'Kids Styling'
  },
  {
    id: 'ig-4',
    image: hair2,
    label: 'LED Vanity Styling Bay',
    tag: 'Salon Studio'
  }
];

export const InstagramStrip: React.FC = () => {
  const { t } = useLanguage();
  return (
    <section
      id="instagram"
      className="py-20 sm:py-24 px-4 sm:px-6 lg:px-10 bg-[#FAFAFA] text-zinc-900 relative z-10 border-b border-zinc-200"
    >
      <div className="max-w-[1400px] mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10"
        >
          <div>
            <div className="font-sans text-xs uppercase tracking-widest text-[#9E6868] mb-3 flex items-center gap-2 font-bold">
              <Instagram className="w-3.5 h-3.5 text-[#9E6868]" />
              <span>{SALON_INFO.instagramHandle}</span>
            </div>
            <h2 className="text-2xl sm:text-4xl font-serif font-bold tracking-tight text-zinc-950 leading-[1.12]">
              {t.instagram.heading}
            </h2>
          </div>

          <motion.a
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            href={SALON_INFO.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-gradient-to-r from-[#833AB4] via-[#C13584] to-[#E1306C] hover:brightness-105 text-white text-xs font-sans font-semibold shadow-sm transition-all self-start md:self-auto whitespace-nowrap"
          >
            <Instagram className="w-4 h-4" />
            <span>{t.instagram.followPrefix} {SALON_INFO.instagramHandle}</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </motion.a>
        </motion.div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
          {SHOWCASE_POSTS.map((post, idx) => (
            <motion.a
              key={post.id}
              href={SALON_INFO.instagram}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.4, delay: idx * 0.06 }}
              className="group relative aspect-[4/5] rounded-2xl overflow-hidden bg-zinc-900 border border-zinc-200 hover:border-[#C13584]/50 shadow-xs hover:shadow-xl transition-all duration-300"
            >
              <img
                src={post.image}
                alt={post.label}
                loading="lazy"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/15 to-transparent opacity-85 group-hover:opacity-95 transition-opacity" />

              <div className="absolute top-3 right-3 w-8 h-8 rounded-full bg-white/90 backdrop-blur-md flex items-center justify-center text-zinc-900 shadow-xs group-hover:scale-110 transition-transform">
                <Instagram className="w-4 h-4 text-[#C13584]" />
              </div>

              <div className="absolute inset-x-3.5 bottom-3.5 text-white font-sans">
                <span className="inline-block text-[10px] uppercase tracking-wider font-semibold text-white/80 mb-0.5">
                  {post.tag}
                </span>
                <div className="flex items-end justify-between gap-2">
                  <p className="text-xs sm:text-sm font-serif font-semibold leading-snug line-clamp-2">
                    {post.label}
                  </p>
                  <ArrowUpRight className="w-4 h-4 text-white/80 shrink-0 opacity-0 group-hover:opacity-100 -translate-x-1 group-hover:translate-x-0 transition-all" />
                </div>
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
};
