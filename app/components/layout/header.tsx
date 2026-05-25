'use client';

import Image from 'next/image';
import { Menu, X } from 'lucide-react';
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const navLinks = [
  { label: 'Home', hindi: 'होम', href: '#home' },
  { label: 'About', hindi: 'परिचय', href: '#about' },
  { label: 'Seva Campaigns', hindi: 'सेवा अभियान', href: '#services' },
  { label: 'Impact', hindi: 'प्रभाव', href: '#impact' },
  { label: 'Testimony', hindi: 'प्रशंसा', href: '#testimonials' },
  { label: 'Contact', hindi: 'संपर्क', href: '#contact' },
] as const;

const HEADER_OFFSET = 90;

function scrollToSection(href: string) {
  const id = href.replace('#', '');
  const el = document.getElementById(id);
  if (!el) return;
  const top = el.getBoundingClientRect().top + window.scrollY - HEADER_OFFSET;
  window.scrollTo({ top, behavior: 'smooth' });
}

function NavButton({ label, hindi, href, onClick }: { label: string; hindi: string; href: string; onClick: () => void }) {
  const [hovered, setHovered] = useState(false);

  return (
    <button
      type="button"
      onClick={onClick}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="relative h-6 overflow-hidden text-[15px] font-medium"
    >
      {/* English label — slides up on hover */}
      <motion.span
        animate={{ y: hovered ? '-100%' : '0%', opacity: hovered ? 0 : 1 }}
        transition={{ duration: 0.25, ease: 'easeInOut' }}
        className="block text-dark"
      >
        {label}
      </motion.span>

      {/* Hindi label — slides up into view on hover */}
      <motion.span
        animate={{ y: hovered ? '-100%' : '0%', opacity: hovered ? 1 : 0 }}
        transition={{ duration: 0.25, ease: 'easeInOut' }}
        className="absolute top-full left-0 w-full text-center text-saffron font-devanagari text-[13px]"
      >
        {hindi}
      </motion.span>
    </button>
  );
}

export default function Header({ ready }: { ready: boolean }) {
  const [menuOpen, setMenuOpen] = useState(false);

  const handleNav = (href: string) => {
    scrollToSection(href);
    setMenuOpen(false);
  };

  return (
    <motion.header
      className="fixed top-0 left-0 right-0 z-50"
      initial={{ y: -80, opacity: 0 }}
      animate={ready ? { y: 0, opacity: 1 } : { y: -80, opacity: 0 }}
      transition={{ duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94], delay: 0.1 }}
    >
      <nav className="max-w-7xl mx-auto px-6 py-5 rounded-b-5xl bg-white/85 backdrop-blur-xl shadow-lg border border-gold/10 flex justify-between items-center">

        {/* Logo */}
        <button
          type="button"
          onClick={() => handleNav('#home')}
          className="flex items-center gap-3 shrink-0"
        >
          <Image
            src="/icon.png"
            width={48}
            height={48}
            alt="CharanVandan logo"
            className="w-12 h-12 object-contain shrink-0"
            priority
          />
          <div>
            <h1 className="font-heading text-4xl font-bold leading-tight">CharanVandan</h1>
            <p className="text-saffron text-sm font-medium">सेवा • संस्कार • समर्पण</p>
          </div>
        </button>

        {/* Desktop links */}
        <div className="hidden md:flex gap-10 items-center">
          {navLinks.map(({ label, hindi, href }) => (
            <NavButton
              key={href}
              label={label}
              hindi={hindi}
              href={href}
              onClick={() => handleNav(href)}
            />
          ))}
        </div>

        {/* Donate CTA */}
        <button
          type="button"
          onClick={() => handleNav('#contact')}
          className="hidden md:inline-flex bg-linear-to-r from-saffron to-deepSaffron text-white px-6 py-3 rounded-xl shadow-lg hover:scale-105 transition"
        >
          Donate Now
        </button>

        {/* Mobile hamburger */}
        <button
          type="button"
          className="md:hidden p-2 text-dark hover:text-saffron transition"
          onClick={() => setMenuOpen((open) => !open)}
          aria-expanded={menuOpen}
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
        >
          {menuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </nav>

      {/* Mobile menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="md:hidden max-w-7xl mx-auto px-6 pb-5"
          >
            <div className="rounded-2xl bg-white/95 backdrop-blur-xl border border-gold/10 shadow-lg p-4 flex flex-col gap-1 text-[15px] font-medium">
              {navLinks.map(({ label, hindi, href }) => (
                <button
                  key={href}
                  type="button"
                  onClick={() => handleNav(href)}
                  className="px-3 py-2.5 rounded-lg text-left hover:text-saffron transition flex items-center justify-between"
                >
                  <span>{label}</span>
                  <span className="text-saffron font-devanagari text-sm">{hindi}</span>
                </button>
              ))}
              <button
                type="button"
                onClick={() => handleNav('#contact')}
                className="mt-2 text-center bg-linear-to-r from-saffron to-deepSaffron text-white px-6 py-3 rounded-xl shadow-lg"
              >
                Donate Now
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
