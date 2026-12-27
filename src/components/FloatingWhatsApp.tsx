import React from 'react';
import { motion } from 'motion/react';
import { MessageCircle } from 'lucide-react';
import { SALON_INFO } from '../data/salonData';
import { useLanguage } from '../context/LanguageContext';

/**
 * Floating WhatsApp quick-chat button for desktop viewports.
 * Hidden on mobile where MobileBookingBar already provides quick WhatsApp access.
 */
export const FloatingWhatsApp: React.FC = () => {
  const { t } = useLanguage();
  return (
    <motion.a
      id="desktop-floating-whatsapp"
      href={`https://wa.me/${SALON_INFO.phoneClean}?text=${encodeURIComponent(SALON_INFO.whatsappMessage)}`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Hair Spray Unisex Salon on WhatsApp"
      initial={{ opacity: 0, scale: 0.7, y: 20 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ delay: 0.8, duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ scale: 1.06, y: -2 }}
      whileTap={{ scale: 0.95 }}
      className="hidden lg:flex fixed bottom-6 right-6 z-30 items-center gap-2.5 pl-4 pr-5 py-3 rounded-full bg-emerald-600 hover:bg-emerald-700 text-white shadow-xl shadow-emerald-900/20 border border-emerald-500/40 font-sans text-xs font-semibold transition-colors cursor-pointer group"
    >
      <span className="relative flex h-2.5 w-2.5">
        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-200 opacity-75" />
        <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-white" />
      </span>
      <MessageCircle className="w-4 h-4 shrink-0" />
      <span>{t.contact.whatsappDesk}</span>
    </motion.a>
  );
};
