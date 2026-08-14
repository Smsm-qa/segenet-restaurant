'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';

// قاموس الترجمات الخاص بالنافبار للغات الثلاث
const content = {
  ar: {
    nav: {
      home: 'الرئيسية',
      menu: 'المنيو',
      categories: 'الأقسام',
      featured: 'الأطباق المميزة',
      contact: 'تواصل معنا',
    },
    orderBtn: 'اطلب الآن 🛒',
  },
  am: {
    nav: {
      home: 'መነሻ ገጽ',
      menu: 'ምናሌ',
      categories: 'ምድቦች',
      featured: 'ልዩ ምግቦች',
      contact: 'ያግኙን',
    },
    orderBtn: 'አሁን ያዝዙ 🛒',
  },
  en: {
    nav: {
      home: 'Home',
      menu: 'Menu',
      categories: 'Categories',
      featured: 'Featured',
      contact: 'Contact Us',
    },
    orderBtn: 'Order Now 🛒',
  }
};

export default function Navbar() {
  const [lang, setLang] = useState('ar');
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const t = content[lang];

  // تأثير التمرير لتغيير خلفية النافبار
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav
      dir={lang === 'en' ? 'ltr' : 'rtl'}
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-neutral-950/90 backdrop-blur-md py-3 shadow-xl border-b border-amber-500/20'
          : 'bg-gradient-to-b from-neutral-950/90 via-neutral-950/50 to-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 group">
          <div className="w-10 h-10 rounded-full bg-amber-500/10 border border-amber-500/30 flex items-center justify-center font-serif text-amber-400 font-bold text-xl group-hover:bg-amber-500 group-hover:text-neutral-950 transition-all duration-300 shadow-md">
            S
          </div>
          <div className="flex flex-col">
            <span className="text-xl font-black tracking-widest text-amber-400 font-serif leading-none">
              SEGENET
            </span>
            <span className="text-[10px] tracking-widest text-emerald-400 uppercase font-bold mt-1">
              RESTAURANT
            </span>
          </div>
        </Link>

        {/* Desktop Links */}
        <ul className="hidden lg:flex items-center gap-7 text-slate-200 font-medium text-sm">
          <li>
            <Link href="/" className="hover:text-amber-400 transition-colors py-1 border-b-2 border-amber-400">
              {t.nav.home}
            </Link>
          </li>
          <li>
            <Link href="/menu" className="hover:text-amber-400 transition-colors py-1 border-b-2 border-transparent hover:border-amber-400">
              {t.nav.menu}
            </Link>
          </li>
          <li>
            <Link href="#categories" className="hover:text-amber-400 transition-colors py-1 border-b-2 border-transparent hover:border-amber-400">
              {t.nav.categories}
            </Link>
          </li>
          <li>
            <Link href="#featured" className="hover:text-amber-400 transition-colors py-1 border-b-2 border-transparent hover:border-amber-400">
              {t.nav.featured}
            </Link>
          </li>
          <li>
            <Link href="/contact" className="hover:text-amber-400 transition-colors py-1 border-b-2 border-transparent hover:border-amber-400">
              {t.nav.contact}
            </Link>
          </li>
        </ul>

        {/* Action Button & Language Switcher */}
        <div className="hidden lg:flex items-center gap-4">
          
          {/* زر تبديل اللغات الثلاث المصغر للنافبار */}
          <div className="flex items-center gap-1 bg-neutral-900/90 border border-neutral-800 p-1 rounded-xl shadow-lg">
            <button
              onClick={() => setLang('ar')}
              className={`px-2.5 py-1 rounded-lg text-xs font-bold transition-all ${
                lang === 'ar' ? 'bg-amber-500 text-neutral-950 shadow' : 'text-gray-400 hover:text-slate-100'
              }`}
            >
              ع
            </button>
            <button
              onClick={() => setLang('am')}
              className={`px-2.5 py-1 rounded-lg text-xs font-bold transition-all ${
                lang === 'am' ? 'bg-amber-500 text-neutral-950 shadow' : 'text-gray-400 hover:text-slate-100'
              }`}
            >
              አማ
            </button>
            <button
              onClick={() => setLang('en')}
              className={`px-2.5 py-1 rounded-lg text-xs font-bold transition-all ${
                lang === 'en' ? 'bg-amber-500 text-neutral-950 shadow' : 'text-gray-400 hover:text-slate-100'
              }`}
            >
              EN
            </button>
          </div>

          <Link
            href="/menu"
            className="bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-neutral-950 font-bold text-xs px-5 py-2.5 rounded-xl transition-all duration-300 shadow-lg shadow-amber-500/20 hover:scale-105"
          >
            {t.orderBtn}
          </Link>
        </div>

        {/* Mobile Menu & Language Button */}
        <div className="flex items-center gap-2 lg:hidden">
          {/* زر تبديل اللغات للموبايل */}
          <div className="flex items-center gap-1 bg-neutral-900/90 border border-neutral-800 p-1 rounded-xl">
            <button
              onClick={() => setLang('ar')}
              className={`px-2 py-1 rounded-lg text-[10px] font-bold ${lang === 'ar' ? 'bg-amber-500 text-neutral-950' : 'text-gray-400'}`}
            >
              ع
            </button>
            <button
              onClick={() => setLang('am')}
              className={`px-2 py-1 rounded-lg text-[10px] font-bold ${lang === 'am' ? 'bg-amber-500 text-neutral-950' : 'text-gray-400'}`}
            >
              አማ
            </button>
            <button
              onClick={() => setLang('en')}
              className={`px-2 py-1 rounded-lg text-[10px] font-bold ${lang === 'en' ? 'bg-amber-500 text-neutral-950' : 'text-gray-400'}`}
            >
              EN
            </button>
          </div>

          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="text-amber-400 p-2 focus:outline-none"
            aria-label="القائمة"
          >
            <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {isMobileMenuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {isMobileMenuOpen && (
        <div className="lg:hidden bg-neutral-900/95 backdrop-blur-2xl border-b border-amber-500/20 px-6 py-6 space-y-4 text-center shadow-2xl">
          <Link
            href="/"
            onClick={() => setIsMobileMenuOpen(false)}
            className="block text-slate-200 hover:text-amber-400 font-medium text-base py-1.5"
          >
            {t.nav.home}
          </Link>
          <Link
            href="/menu"
            onClick={() => setIsMobileMenuOpen(false)}
            className="block text-slate-200 hover:text-amber-400 font-medium text-base py-1.5"
          >
            {t.nav.menu}
          </Link>
          <Link
            href="#categories"
            onClick={() => setIsMobileMenuOpen(false)}
            className="block text-slate-200 hover:text-amber-400 font-medium text-base py-1.5"
          >
            {t.nav.categories}
          </Link>
          <Link
            href="#featured"
            onClick={() => setIsMobileMenuOpen(false)}
            className="block text-slate-200 hover:text-amber-400 font-medium text-base py-1.5"
          >
            {t.nav.featured}
          </Link>
          <Link
            href="/contact"
            onClick={() => setIsMobileMenuOpen(false)}
            className="block text-slate-200 hover:text-amber-400 font-medium text-base py-1.5"
          >
            {t.nav.contact}
          </Link>
          
          <div className="pt-4 border-t border-neutral-800">
            <Link
              href="/menu"
              onClick={() => setIsMobileMenuOpen(false)}
              className="block w-full bg-amber-500 text-neutral-950 font-bold py-3 rounded-xl shadow-lg text-sm"
            >
              {t.orderBtn}
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
}