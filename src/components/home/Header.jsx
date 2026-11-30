'use client';

import { useState } from 'react';
import { BiGlobe, BiMenu, BiX } from 'react-icons/bi';
import { t } from '@/lib/i18n';

export default function Header({ lang, setLang }) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);
  const toggleLang = () => setLang(lang === 'en' ? 'id' : 'en');

  const navLinks = [
    { href: '#products', label: 'Products', labelId: 'Produk' },
    { href: '#quality', label: 'Quality', labelId: 'Kualitas' },
    { href: '#export', label: 'Export process', labelId: 'Proses ekspor' },
    { href: '#estimator', label: 'Load estimator', labelId: 'Estimasi muatan' },
  ];

  return (
    <header id="header" className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-[#071522]/90 text-white backdrop-blur-md">
      <a href="#main" className="fixed left-4 top-4 z-[100] -translate-y-24 rounded bg-white px-4 py-3 font-semibold text-navy focus:translate-y-0">
        Skip to content
      </a>

      <nav className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5 lg:px-8" aria-label="Primary navigation">
        <a href="#home" className="flex min-h-12 items-center gap-3" aria-label="NBE Global home">
          <span className="grid h-10 w-10 place-items-center rounded-lg border border-amber/70 bg-amber text-xl text-navy">
            <BiGlobe />
          </span>
          <span className="font-display text-lg font-extrabold tracking-tight">
            NBE <span className="text-[#efad49]">GLOBAL</span>
          </span>
        </a>

        <button 
          onClick={toggleMenu}
          className="grid h-12 w-12 place-items-center rounded-lg border border-white/20 md:hidden" 
          aria-expanded={isMenuOpen} 
          aria-label={isMenuOpen ? 'Close menu' : 'Open menu'}
        >
          {isMenuOpen ? <BiX size={24} /> : <BiMenu size={24} />}
        </button>

        <div className="hidden items-center gap-7 md:flex">
          {navLinks.map((link) => (
            <a key={link.href} href={link.href} className="nav-link py-3 transition-colors hover:text-[#d99730]">
              {lang === 'en' ? link.label : link.labelId}
            </a>
          ))}
          <button 
            onClick={toggleLang}
            className="min-h-12 rounded-lg border border-white/25 px-4 font-semibold transition-colors hover:bg-white/10"
            aria-label="Switch language"
          >
            {lang === 'en' ? 'ID' : 'EN'}
          </button>
          <a 
            href="#rfq" 
            className="min-h-12 rounded-lg bg-amber px-5 py-3 font-bold text-navy transition active:scale-95"
          >
            {lang === 'en' ? 'Request quote' : 'Minta penawaran'}
          </a>
        </div>
      </nav>

      <div 
        className={`${isMenuOpen ? 'block' : 'hidden'} border-t border-white/10 bg-navy px-5 pb-[calc(1rem+env(safe-area-inset-bottom))] md:hidden`}
      >
        <div className="grid py-3">
          {navLinks.map((link) => (
            <a 
              key={link.href} 
              href={link.href} 
              onClick={toggleMenu}
              className="min-h-12 py-3 transition-colors hover:text-[#d99730]"
            >
              {lang === 'en' ? link.label : link.labelId}
            </a>
          ))}
          <div className="mt-2 flex gap-3">
            <button 
              onClick={toggleLang}
              className="min-h-12 flex-1 rounded-lg border border-white/25 font-semibold"
            >
              {lang === 'en' ? 'ID' : 'EN'}
            </button>
            <a 
              href="#rfq" 
              onClick={toggleMenu}
              className="min-h-12 flex-1 rounded-lg bg-amber px-4 py-3 text-center font-bold text-navy"
            >
              {lang === 'en' ? 'Request quote' : 'Minta penawaran'}
            </a>
          </div>
        </div>
      </div>
    </header>
  );
}