'use client';
import { useState } from 'react';
import Link from 'next/link';

// قاموس الترجمات الخاص بالفوتر للغات الثلاث
const content = {
  ar: {
    desc: 'نأخذك في رحلة تذوق استثنائية تجمع بين أصالة المطبخ السوداني، عراقة الأطباق الإثيوبية، ونكهات العالم الفاخرة في أجواء راقية.',
    openStatus: 'المطعم مفتوح الآن للطلبات',
    quickLinksTitle: 'روابط سريعة',
    links: {
      home: 'الرئيسية',
      menu: 'قائمة الطعام (المنيو 🍲)',
      categories: 'أقسام المطعم',
      featured: 'الأطباق الأكثر طلباً ⭐',
    },
    hoursTitle: 'أوقات العمل',
    hours: {
      allDays: 'جميع الأيام:',
      timeAll: '11:00 ص - 12:00 م',
      friday: 'الجمعة:',
      timeFri: '01:00 م - 01:00 ص',
      delivery: '⚡ خدمة التوصيل السريع متوفرة طوال أوقات العمل',
    },
    contactTitle: 'تواصل معنا',
    address: 'معيذر، الشارع التجاري مقابل بالمز مول، الدوحة، قطر',
    whatsapp: 'واتساب الطلبات السريعة',
    rights: 'جميع الحقوق محفوظة.',
    socials: { instagram: 'انستغرام', facebook: 'فيسبوك', tiktok: 'تيك توك' }
  },
  am: {
    desc: 'የሱዳን እና የኢትዮጵያ ባህላዊ ምግቦች ከልዩ አለም አቀፍ ጣዕም ጋር በታላቅ ድምቀት የሚያገኙበት.',
    openStatus: 'ሬስቶራንቱ ለአገልግሎት ክፍት ነው',
    quickLinksTitle: 'ፈጣን አገናኞች',
    links: {
      home: 'መነሻ ገጽ',
      menu: 'የምግብ ዝርዝር (ምናሌ 🍲)',
      categories: 'የምግብ ምድቦች',
      featured: 'በብዛት የተጠየቁ ⭐',
    },
    hoursTitle: 'የስራ ሰዓታት',
    hours: {
      allDays: 'ሁሉም ቀናት:',
      timeAll: '11:00 ጠዋት - 6:00 ማታ',
      friday: 'አርብ:',
      timeFri: '07:00 ከሰዓት - 07:00 ሌሊት',
      delivery: '⚡ የቤት ውስጥ የማድረስ አገልግሎት በስራ ሰዓት ሁሉ አለ',
    },
    contactTitle: 'ያግኙን',
    address: 'መይዘር፣ የንግድ መንገድ፣ ከፓልምስ ሞል ፊት ለፊት',
    whatsapp: 'ፈጣን የዋትስአፕ ትዕዛዝ',
    rights: 'መብቱ በህግ የተጠበቀ ነው።',
    socials: { instagram: 'ኢንስታግራም', facebook: 'ፌስቡክ', tiktok: 'ቲክቶክ' }
  },
  en: {
    desc: 'Taking you on an exceptional culinary journey combining the authenticity of Sudanese cuisine, rich Ethiopian dishes, and luxurious global flavors.',
    openStatus: 'Restaurant is open for orders',
    quickLinksTitle: 'Quick Links',
    links: {
      home: 'Home',
      menu: 'Menu (Dishes 🍲)',
      categories: 'Categories',
      featured: 'Featured Dishes ⭐',
    },
    hoursTitle: 'Working Hours',
    hours: {
      allDays: 'All Days:',
      timeAll: '11:00 AM - 12:00 AM',
      friday: 'Friday:',
      timeFri: '01:00 PM - 01:00 AM',
      delivery: '⚡ Fast delivery service available during working hours',
    },
    contactTitle: 'Contact Us',
    address: 'Maizher, Commercial Street, Opposite Palmz Mall, Doha, Qatar',
    whatsapp: 'Quick WhatsApp Orders',
    rights: 'All rights reserved.',
    socials: { instagram: 'Instagram', facebook: 'Facebook', tiktok: 'TikTok' }
  }
};

export default function Footer() {
  const [lang, setLang] = useState('ar');
  const t = content[lang];

  return (
    <footer 
      dir={lang === 'en' ? 'ltr' : 'rtl'}
      className="bg-gradient-to-b from-neutral-950 via-neutral-900 to-neutral-950 border-t border-amber-500/30 text-gray-400 pt-20 pb-10 relative overflow-hidden"
    >
      
      {/* عناصر جمالية في الخلفية (إضاءة هادئة) */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-amber-500/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-emerald-500/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* شريط التحكم باللغة العلوي داخل الفوتر */}
        <div className="flex justify-center md:justify-end mb-12">
          <div className="flex items-center gap-1.5 bg-neutral-950/90 border border-neutral-800 p-1.5 rounded-2xl shadow-2xl backdrop-blur-md">
            <button
              onClick={() => setLang('ar')}
              className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all ${
                lang === 'ar' ? 'bg-amber-500 text-neutral-950 shadow-lg shadow-amber-500/20 scale-105' : 'text-gray-400 hover:text-slate-100 hover:bg-neutral-900'
              }`}
            >
              🇸🇩/🇸🇦 العربية
            </button>
            <button
              onClick={() => setLang('am')}
              className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all ${
                lang === 'am' ? 'bg-amber-500 text-neutral-950 shadow-lg shadow-amber-500/20 scale-105' : 'text-gray-400 hover:text-slate-100 hover:bg-neutral-900'
              }`}
            >
              🇪🇹 አማርኛ
            </button>
            <button
              onClick={() => setLang('en')}
              className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all ${
                lang === 'en' ? 'bg-amber-500 text-neutral-950 shadow-lg shadow-amber-500/20 scale-105' : 'text-gray-400 hover:text-slate-100 hover:bg-neutral-900'
              }`}
            >
              🇬🇧 English
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 pb-16 border-b border-neutral-800/80">
          
          {/* 1. Brand Info */}
          <div className="space-y-5">
            <Link href="/" className="flex items-center gap-3 group">
              <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-amber-500/20 to-amber-500/5 border border-amber-500/40 flex items-center justify-center font-serif text-amber-400 font-bold text-xl shadow-lg shadow-amber-500/10 group-hover:scale-105 transition-transform">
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
            <p className="text-xs font-light leading-relaxed text-gray-300">
              {t.desc}
            </p>
            <div className="pt-2 flex items-center gap-3">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-bold bg-emerald-950 text-emerald-400 border border-emerald-500/30">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                {t.openStatus}
              </span>
            </div>
          </div>

          {/* 2. Navigation Links */}
          <div className="space-y-4">
            <h4 className={`text-slate-100 font-bold text-sm tracking-wide ${lang === 'en' ? 'border-l-2 pl-3' : 'border-r-2 pr-3'} border-amber-400`}>
              {t.quickLinksTitle}
            </h4>
            <ul className="space-y-2.5 text-xs font-light">
              <li>
                <Link href="/" className={`hover:text-amber-400 hover:${lang === 'en' ? 'translate-x-1' : '-translate-x-1'} inline-block transition-all`}>
                  {t.links.home}
                </Link>
              </li>
              <li>
                <Link href="/menu" className={`hover:text-amber-400 hover:${lang === 'en' ? 'translate-x-1' : '-translate-x-1'} inline-block transition-all`}>
                  {t.links.menu}
                </Link>
              </li>
              <li>
                <Link href="#categories" className={`hover:text-amber-400 hover:${lang === 'en' ? 'translate-x-1' : '-translate-x-1'} inline-block transition-all`}>
                  {t.links.categories}
                </Link>
              </li>
              <li>
                <Link href="#featured" className={`hover:text-amber-400 hover:${lang === 'en' ? 'translate-x-1' : '-translate-x-1'} inline-block transition-all`}>
                  {t.links.featured}
                </Link>
              </li>
            </ul>
          </div>

          {/* 3. Working Hours */}
          <div className="space-y-4">
            <h4 className={`text-slate-100 font-bold text-sm tracking-wide ${lang === 'en' ? 'border-l-2 pl-3' : 'border-r-2 pr-3'} border-amber-400`}>
              {t.hoursTitle}
            </h4>
            <ul className="space-y-3 text-xs font-light">
              <li className="flex justify-between items-center bg-neutral-900/60 p-2.5 rounded-xl border border-neutral-800">
                <span className="text-gray-300">{t.hours.allDays}</span>
                <span className="text-amber-400 font-mono font-bold">{t.hours.timeAll}</span>
              </li>
              <li className="flex justify-between items-center bg-neutral-900/60 p-2.5 rounded-xl border border-neutral-800">
                <span className="text-gray-300">{t.hours.friday}</span>
                <span className="text-amber-400 font-mono font-bold">{t.hours.timeFri}</span>
              </li>
              <li className="text-emerald-400 font-medium text-[11px] pt-1 flex items-center gap-1.5">
                {t.hours.delivery}
              </li>
            </ul>
          </div>

          {/* 4. Contact Details */}
          <div className="space-y-4">
            <h4 className={`text-slate-100 font-bold text-sm tracking-wide ${lang === 'en' ? 'border-l-2 pl-3' : 'border-r-2 pr-3'} border-amber-400`}>
              {t.contactTitle}
            </h4>
            <ul className="space-y-3 text-xs font-light">
              <li className="flex items-center gap-3 bg-neutral-900/60 p-2.5 rounded-xl border border-neutral-800">
                <span className="text-base">📍</span>
                <span className="text-gray-300">{t.address}</span>
              </li>
              <li>
                <a 
                  href="tel:+97472153780" 
                  className="flex items-center gap-3 bg-neutral-900/60 hover:bg-neutral-800/80 p-2.5 rounded-xl border border-neutral-800 transition-all group"
                >
                  <span className="text-base">📞</span>
                  <span dir="ltr" className="font-mono text-amber-400 font-bold group-hover:scale-105 transition-transform">+974 72153780</span>
                </a>
              </li>
              <li>
                <a 
                  href="https://wa.me/97472153780" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 bg-emerald-600/20 hover:bg-emerald-600/30 text-emerald-400 border border-emerald-500/30 p-2.5 rounded-xl font-bold transition-all text-center"
                >
                  <span>💬</span> {t.whatsapp}
                </a>
              </li>
            </ul>
          </div>

        </div>

        {/* Copyright & Socials */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-6 text-xs font-light text-gray-500">
          <p>© {new Date().getFullYear()} Segenet Restaurant. {t.rights}</p>
          
          <div className="flex items-center gap-4">
            <a 
              href="#" 
              aria-label={t.socials.instagram}
              className="w-9 h-9 rounded-xl bg-neutral-900 hover:bg-amber-500 hover:text-neutral-950 border border-neutral-800 flex items-center justify-center text-gray-300 transition-all shadow-sm"
            >
              📷
            </a>
            <a 
              href="#" 
              aria-label={t.socials.facebook}
              className="w-9 h-9 rounded-xl bg-neutral-900 hover:bg-amber-500 hover:text-neutral-950 border border-neutral-800 flex items-center justify-center text-gray-300 transition-all shadow-sm"
            >
              📘
            </a>
            <a 
              href="#" 
              aria-label={t.socials.tiktok}
              className="w-9 h-9 rounded-xl bg-neutral-900 hover:bg-amber-500 hover:text-neutral-950 border border-neutral-800 flex items-center justify-center text-gray-300 transition-all shadow-sm"
            >
              🎵
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
