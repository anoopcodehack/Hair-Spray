import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, Phone, ArrowUpRight, Globe } from 'lucide-react';
import { useBooking } from '../context/BookingContext';
import { useLanguage, LANGUAGE_OPTIONS } from '../context/LanguageContext';
import { SALON_INFO } from '../data/salonData';
import { SalonLogo } from './SalonLogo';

export const Navbar: React.FC = () => {
  const { openBooking } = useBooking();
  const { lang, setLang, t } = useLanguage();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 30);

      const sections = [
        'home',
        'about',
        'services',
        'how-we-work',
        'stylists',
        'pricing',
        'reviews',
        'gallery',
        'faq',
        'contact'
      ];

      const current = sections.find((section) => {
        const el = document.getElementById(section);
        if (el) {
          const rect = el.getBoundingClientRect();
          return rect.top <= 140 && rect.bottom >= 140;
        }
        return false;
      });

      if (current) {
        setActiveSection(current);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: t.nav.home, href: '#home', id: 'home' },
    { label: t.nav.about, href: '#about', id: 'about' },
    { label: t.nav.services, href: '#services', id: 'services' },
    { label: t.nav.process, href: '#how-we-work', id: 'how-we-work' },
    { label: t.nav.stylists, href: '#stylists', id: 'stylists' },
    { label: t.nav.pricing, href: '#pricing', id: 'pricing' },
    { label: t.nav.reviews, href: '#reviews', id: 'reviews' },
    { label: t.nav.gallery, href: '#gallery', id: 'gallery' },
    { label: t.nav.faq, href: '#faq', id: 'faq' },
    { label: t.nav.contact, href: '#contact', id: 'contact' }
  ];

  const handleNavClick = (href: string) => {
    setMobileMenuOpen(false);
    const target = document.querySelector(href) as HTMLElement | null;
    if (target) {
      const lenisInstance = (window as unknown as { __lenis?: { scrollTo: (el: HTMLElement | string, options?: { offset?: number; duration?: number }) => void } }).__lenis;
      if (lenisInstance) {
        lenisInstance.scrollTo(target, { offset: -70, duration: 1.1 });
      } else {
        target.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  return (
    <header
      id="main-navbar-header"
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        isScrolled ? 'py-3 px-3 sm:px-6 lg:px-10' : 'py-4 px-3 sm:px-6 lg:px-10'
      }`}
    >
      <div
        id="navbar-glass-container"
        className={`max-w-[1400px] mx-auto rounded-2xl sm:rounded-full bg-white/95 text-zinc-900 border border-zinc-200/90 backdrop-blur-xl transition-all duration-300 flex items-center justify-between px-4 sm:px-6 ${
          isScrolled ? 'py-2.5 shadow-md shadow-zinc-900/5' : 'py-3 shadow-xs'
        }`}
      >
        {/* Brand Logo with Official Unisex Emblem */}
        <a
          id="navbar-brand-logo"
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick('#home');
          }}
          className="flex items-center gap-2 sm:gap-3 group cursor-pointer min-w-0 shrink-0"
        >
          <SalonLogo size="md" />
          <div className="flex flex-col min-w-0">
            <div className="flex items-center gap-1.5">
              <span className="font-serif text-base sm:text-lg font-bold tracking-tight text-zinc-950 whitespace-nowrap">
                Hair Spray
              </span>
              <span className="hidden sm:inline-flex text-[10px] font-sans px-1.5 py-0.5 rounded-full bg-stone-100 border border-stone-200 text-stone-700 font-semibold tracking-wider uppercase whitespace-nowrap">
                {t.nav.unisex}
              </span>
            </div>
            <span className="text-[10px] sm:text-[11px] font-sans tracking-wide text-zinc-500 font-normal whitespace-nowrap truncate">
              {t.nav.subtitle} <span className="hidden sm:inline">· Est. 2017</span>
            </span>
          </div>
        </a>

        {/* Desktop Navigation Links */}
        <nav
          id="desktop-nav-menu"
          className={`hidden lg:flex items-center min-w-0 ${
            lang === 'kn' ? 'gap-0.5' : 'gap-1'
          }`}
        >
          {navLinks.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <a
                key={link.id}
                id={`nav-link-${link.id}`}
                href={link.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(link.href);
                }}
                className={`font-sans font-medium tracking-normal rounded-full transition-all duration-200 whitespace-nowrap ${
                  lang === 'kn'
                    ? 'text-[11px] px-2 py-1.5'
                    : 'text-xs px-3 py-1.5'
                } ${
                  isActive
                    ? 'bg-zinc-900 text-white font-semibold shadow-xs'
                    : 'text-zinc-600 hover:text-zinc-950 hover:bg-zinc-100'
                }`}
              >
                {link.label}
              </a>
            );
          })}
        </nav>

        {/* Right Actions: Language Switcher + Call + Book Now CTA + Mobile Toggle */}
        <div id="navbar-actions" className="flex items-center gap-1.5 sm:gap-2">
          {/* Desktop EN / ಕನ್ನಡ / हिं Switcher */}
          <div
            id="desktop-lang-switcher"
            role="group"
            aria-label={t.nav.languageLabel}
            className="hidden xl:flex items-center gap-0.5 p-0.5 rounded-full border border-zinc-200 bg-zinc-50 text-[11px] font-sans font-semibold"
          >
            {LANGUAGE_OPTIONS.map((opt) => (
              <button
                key={opt.code}
                type="button"
                id={`lang-btn-${opt.code}`}
                onClick={() => setLang(opt.code)}
                className={`px-2 py-1 rounded-full transition-colors cursor-pointer whitespace-nowrap ${
                  lang === opt.code
                    ? 'bg-zinc-900 text-white shadow-2xs'
                    : 'text-zinc-600 hover:text-zinc-950'
                }`}
              >
                {opt.short}
              </button>
            ))}
          </div>

          {/* Quick Call Button (Tablet & Desktop) */}
          <a
            id="nav-quick-call"
            href={`tel:${SALON_INFO.phoneClean}`}
            className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-zinc-700 hover:text-zinc-950 rounded-full border border-zinc-200 hover:border-zinc-300 transition-all hover:bg-zinc-50 whitespace-nowrap"
          >
            <Phone className="w-3.5 h-3.5 text-[#9E6868]" />
            <span>{t.nav.call}</span>
          </a>

          {/* Book Now Button */}
          <button
            id="nav-book-now-btn"
            onClick={() => openBooking()}
            className="flex items-center gap-1.5 sm:gap-2 bg-zinc-900 text-white hover:bg-black px-3 sm:px-4 py-2 rounded-full text-[11px] sm:text-xs font-semibold uppercase tracking-wider transition-all duration-300 hover:scale-105 active:scale-95 cursor-pointer shadow-xs whitespace-nowrap shrink-0"
          >
            <span>{t.nav.bookNow}</span>
            <ArrowUpRight className="w-3.5 h-3.5 text-zinc-300 hidden sm:inline" />
          </button>

          {/* Mobile Hamburger Menu Toggle */}
          <button
            id="mobile-menu-toggle-btn"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Open Mobile Menu"
            className="lg:hidden w-9 h-9 rounded-full border border-zinc-200 bg-zinc-50 hover:bg-zinc-100 flex items-center justify-center text-zinc-800 cursor-pointer"
          >
            {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4 text-zinc-700" />}
          </button>
        </div>
      </div>

      {/* Fullscreen Mobile Glass Drawer Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            id="mobile-menu-drawer"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="lg:hidden fixed inset-x-4 top-20 z-50 p-6 rounded-3xl bg-white/95 text-zinc-900 border border-zinc-200 shadow-2xl backdrop-blur-2xl"
          >
            <div className="flex flex-col gap-3">
              <div className="flex items-center justify-between pb-3 border-b border-zinc-100">
                <span className="text-xs font-sans font-medium uppercase tracking-wider text-zinc-500">
                  {t.nav.salonNavigation}
                </span>
                <span className="text-xs font-sans font-semibold text-zinc-800">
                  4.7 ★ (301)
                </span>
              </div>

              {/* Mobile / Tablet Language Switcher */}
              <div className="flex items-center justify-between gap-2 py-2 border-b border-zinc-100">
                <span className="text-xs font-sans font-semibold text-zinc-600 flex items-center gap-1.5">
                  <Globe className="w-3.5 h-3.5 text-[#9E6868]" />
                  <span>{t.nav.languageLabel}</span>
                </span>
                <div className="flex items-center gap-1 bg-zinc-100 p-0.5 rounded-full border border-zinc-200">
                  {LANGUAGE_OPTIONS.map((opt) => (
                    <button
                      key={opt.code}
                      type="button"
                      id={`mobile-lang-btn-${opt.code}`}
                      onClick={() => setLang(opt.code)}
                      className={`px-3 py-1 rounded-full text-[11px] font-sans font-semibold transition-colors cursor-pointer ${
                        lang === opt.code
                          ? 'bg-zinc-900 text-white shadow-2xs'
                          : 'text-zinc-600 hover:text-zinc-950'
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2 my-2">
                {navLinks.map((link) => (
                  <a
                    key={link.id}
                    href={link.href}
                    onClick={(e) => {
                      e.preventDefault();
                      handleNavClick(link.href);
                    }}
                    className="p-2.5 rounded-xl hover:bg-zinc-100 text-xs font-sans font-medium text-zinc-700 hover:text-zinc-950 transition-colors"
                  >
                    {link.label}
                  </a>
                ))}
              </div>

              <div className="pt-3 border-t border-zinc-100 flex items-center gap-3">
                <a
                  href={`tel:${SALON_INFO.phoneClean}`}
                  className="flex-1 py-3 text-center rounded-xl border border-zinc-200 text-xs font-semibold text-zinc-800 hover:bg-zinc-50"
                >
                  {t.nav.callReception}
                </a>
                <button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    openBooking();
                  }}
                  className="flex-1 py-3 text-center rounded-xl bg-zinc-900 hover:bg-black text-white text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-1.5"
                >
                  <span>{t.nav.bookOnline}</span>
                  <ArrowUpRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
