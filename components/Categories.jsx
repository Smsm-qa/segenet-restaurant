'use client';
import { useState } from 'react';
import Link from 'next/link';

// قاموس الترجمات الخاص بهذا المكون فقط (أو يمكنك ربطه بـ Context عام)
const translations = {
  ar: {
    badge: 'قائمة التنوع',
    title: 'أقسام المطعم الرئيسية',
    desc: 'استكشف تشكيلتنا الواسعة التي ترضي جميع الأذواق والمناسبات',
    browse: 'تصفح الأطباق',
    categories: [
      { id: 'sudanese', title: 'المطبخ السوداني', subtitle: 'أعرق الأطباق والنكهات الشعبية الأصيلة', icon: '🍲', bg: 'from-amber-950/60 via-neutral-900 to-neutral-950', border: 'border-amber-500/30' },
      { id: 'ethiopian', title: 'المطبخ الإثيوبي', subtitle: 'التيبس والأنجيرا والتوابل الفريدة', icon: '🥘', bg: 'from-emerald-950/60 via-neutral-900 to-neutral-950', border: 'border-emerald-500/30' },
      { id: 'international', title: 'المطبخ العالمي', subtitle: 'مشويات، برجر، وأطباق غربية مميزة', icon: '🍔', bg: 'from-orange-950/60 via-neutral-900 to-neutral-950', border: 'border-orange-500/30' },
      { id: 'drinks', title: 'العصائر والمشروبات', subtitle: 'عصائر طبيعية طازجة وقهوة سودانية وإثيوبية', icon: '☕', bg: 'from-yellow-950/60 via-neutral-900 to-neutral-950', border: 'border-yellow-500/30' },
    ]
  },
  am: {
    badge: 'የምግብ ዝርዝር',
    title: 'ዋና ዋና የምግብ ምድቦች',
    desc: 'ሁሉንም ጣዕሞች እና ዝግጅቶች የሚያረካ ሰፊ ምርጫችንን ያስሱ',
    browse: 'ምግቦችን ይመልከቱ',
    categories: [
      { id: 'sudanese', title: 'የሱዳን ምግብ ቤት', subtitle: 'ታዋቂ ባህላዊ እና እውነተኛ የሱዳን ምግቦች', icon: '🍲', bg: 'from-amber-950/60 via-neutral-900 to-neutral-950', border: 'border-amber-500/30' },
      { id: 'ethiopian', title: 'የኢትዮጵያ ምግብ ቤት', subtitle: 'ጥብስ፣ እንጀራ እና ልዩ ቅመማ ቅመሞች', icon: '🥘', bg: 'from-emerald-950/60 via-neutral-900 to-neutral-950', border: 'border-emerald-500/30' },
      { id: 'international', title: 'አለም አቀፍ ምግቦች', subtitle: 'ግሪል፣ በርገር እና ልዩ ምዕራባዊ ምግቦች', icon: '🍔', bg: 'from-orange-950/60 via-neutral-900 to-neutral-950', border: 'border-orange-500/30' },
      { id: 'drinks', title: 'መጠጦች እና ጭማቂዎች', subtitle: 'ፍሬሽ ጭማቂዎች እና ባህላዊ ቡና', icon: '☕', bg: 'from-yellow-950/60 via-neutral-900 to-neutral-950', border: 'border-yellow-500/30' },
    ]
  },
  en: {
    badge: 'DIVERSITY MENU',
    title: 'Main Restaurant Categories',
    desc: 'Explore our wide selection designed to satisfy all tastes and occasions',
    browse: 'Browse Dishes',
    categories: [
      { id: 'sudanese', title: 'Sudanese Kitchen', subtitle: 'The most prestigious traditional flavors', icon: '🍲', bg: 'from-amber-950/60 via-neutral-900 to-neutral-950', border: 'border-amber-500/30' },
      { id: 'ethiopian', title: 'Ethiopian Kitchen', subtitle: 'Tibs, Injera, and unique spices', icon: '🥘', bg: 'from-emerald-950/60 via-neutral-900 to-neutral-950', border: 'border-emerald-500/30' },
      { id: 'international', title: 'International Kitchen', subtitle: 'Grills, burgers, and western specialties', icon: '🍔', bg: 'from-orange-950/60 via-neutral-900 to-neutral-950', border: 'border-orange-500/30' },
      { id: 'drinks', title: 'Drinks & Beverages', subtitle: 'Fresh natural juices and special coffee', icon: '☕', bg: 'from-yellow-950/60 via-neutral-900 to-neutral-950', border: 'border-yellow-500/30' },
    ]
  }
};

export default function Categories() {
  const [lang, setLang] = useState('ar');
  const t = translations[lang];

  return (
    <section 
      id="categories" 
      dir={lang === 'en' ? 'ltr' : 'rtl'}
      className="py-24 bg-gradient-to-b from-neutral-950 via-neutral-900 to-neutral-950 border-t border-neutral-900 relative overflow-hidden"
    >
      {/* إضاءة خلفية جمالية هادئة */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-amber-500/5 blur-[120px] pointer-events-none rounded-full" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* شريط العنوان وزر تغيير اللغات */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 mb-16 pb-8 border-b border-neutral-800/80">
          
          <div className="text-center md:text-start space-y-3">
            <span className="inline-block text-amber-400 text-xs font-bold tracking-widest uppercase px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/20">
              {t.badge}
            </span>
            <h2 className="text-3xl md:text-4xl font-black text-slate-100 font-serif">
              {t.title}
            </h2>
            <p className="text-gray-400 text-xs md:text-sm max-w-xl font-light">
              {t.desc}
            </p>
          </div>

          {/* زر تبديل اللغات الثلاث الأنيق */}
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

        {/* Categories Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {t.categories.map((cat) => (
            <Link
              key={cat.id}
              href={`/menu?category=${cat.id}`}
              className={`group relative p-7 rounded-3xl bg-gradient-to-b ${cat.bg} border ${cat.border} hover:border-amber-400/80 transition-all duration-500 hover:-translate-y-2.5 flex flex-col justify-between shadow-2xl overflow-hidden`}
            >
              {/* تأثير إضاءة عند التمرير */}
              <div className="absolute inset-0 bg-gradient-to-t from-amber-500/10 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />

              <div className="space-y-5 relative z-10">
                <div className="w-16 h-16 rounded-2xl bg-neutral-900/90 border border-neutral-700/60 flex items-center justify-center text-3xl shadow-lg group-hover:scale-110 group-hover:rotate-3 transition-transform duration-300">
                  {cat.icon}
                </div>
                <div>
                  <h3 className="text-xl font-bold text-slate-100 group-hover:text-amber-400 transition-colors font-serif">
                    {cat.title}
                  </h3>
                  <p className="text-gray-400 text-xs mt-2.5 font-light leading-relaxed">
                    {cat.subtitle}
                  </p>
                </div>
              </div>

              <div className="pt-8 flex items-center justify-between text-xs font-bold text-amber-400 relative z-10 border-t border-neutral-800/60 mt-6">
                <span>{t.browse}</span>
                <span className={`transform group-hover:${lang === 'en' ? 'translate-x-1.5' : '-translate-x-1.5'} transition-transform text-base`}>
                  {lang === 'en' ? '→' : '←'}
                </span>
              </div>
            </Link>
          ))}
        </div>

      </div>
    </section>
  );
}