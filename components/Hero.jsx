'use client';
import { useState } from 'react';
import Link from 'next/link';

// قاموس الترجمات الخاص بالهيرو للغات الثلاث
const content = {
  ar: {
    badge: 'مرحباً بكم في مطعم سيجنت Segenet',
    titleLine1: 'ملتقى الأصالة و',
    titleLine2: 'المذاق الأصيل',
    description: 'نأخذكم في رحلة طهي فريدة تجمع بين أشهى الأطباق السودانية، الإثيوبية، والعالمية، مُحضّرة بكل حب وبأعلى معايير الجودة.',
    menuBtn: 'تصفح المنيو',
    orderBtn: 'اطلب مباشر',
    exploreBtn: 'استكشف الأقسام',
    highlights: [
      { text: 'مكونات طازجة يومياً', icon: '✨' },
      { text: 'نكهات أصلية متفرّدة', icon: '🔥' },
      { text: 'توصيل سريع ومباشر', icon: '⚡' },
      { text: 'خدمة عزائم ومناسبات', icon: '👑' },
    ]
  },
  am: {
    badge: 'እንኳን ወደ ሲግኔት ሬስቶራንት በደህና መጡ',
    titleLine1: 'የባህል መገናኛ እና',
    titleLine2: 'እውነተኛው ጣዕም',
    description: 'የሱዳን፣ የኢትዮጵያ እና አለም አቀፍ ምርጥ ምግቦችን በልዩ ጥራትና በፍቅር በማዘጋጀት የማይረሳ የምግብ ልምድ እናቀርባለን።',
    menuBtn: 'ምናሌውን ይመልከቱ',
    orderBtn: 'ቀጥታ ያዝዙ',
    exploreBtn: 'ምድቦችን ያስሱ',
    highlights: [
      { text: 'ዕለታዊ ትኩስ እቃዎች', icon: '✨' },
      { text: 'ልዩ እና እውነተኛ ጣዕም', icon: '🔥' },
      { text: 'ፈጣን የማድረስ አገልግሎት', icon: '⚡' },
      { text: 'ለድግሶችና ዝግጅቶች ዝግጁ', icon: '👑' },
    ]
  },
  en: {
    badge: 'Welcome to Segenet Restaurant',
    titleLine1: 'Where Heritage Meets',
    titleLine2: 'Authentic Taste',
    description: 'Taking you on a unique culinary journey combining the finest Sudanese, Ethiopian, and international dishes, prepared with love and high quality.',
    menuBtn: 'Browse Menu',
    orderBtn: 'Order Direct',
    exploreBtn: 'Explore Categories',
    highlights: [
      { text: 'Daily Fresh Ingredients', icon: '✨' },
      { text: 'Unique Original Flavors', icon: '🔥' },
      { text: 'Fast & Direct Delivery', icon: '⚡' },
      { text: 'Catering & Events Service', icon: '👑' },
    ]
  }
};

export default function Hero() {
  const [lang, setLang] = useState('ar');
  const t = content[lang];

  return (
    <section 
      dir={lang === 'en' ? 'ltr' : 'rtl'}
      className="relative min-h-screen flex items-center justify-center bg-neutral-950 overflow-hidden pt-32 pb-16"
    >
      {/* 1. صورة خلفية شفافة واقعية للمطعم مع تأثير دمج وتغميق (Overlay) */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-25 mix-blend-luminosity scale-105 pointer-events-none transition-transform duration-1000"
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1544025162-d76694265947?q=80&w=2000&auto=format&fit=crop')` 
          // رابط صورة لحوم وشويات فاخرة تناسب طابع المطعم
        }}
      />

      {/* 2. تدرجات ليلية فوق الصورة لضمان وضوح وقراءة النصوص تماماً */}
      <div className="absolute inset-0 bg-gradient-to-b from-neutral-950/90 via-neutral-950/80 to-neutral-950 z-10" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-amber-900/10 via-transparent to-neutral-950 z-10" />
      
      {/* 3. شبكة زخرفية خفيفة */}
      <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#f59e0b_1px,transparent_1px)] [background-size:16px_16px] z-0" />

      <div className="relative z-20 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-8">
        
        {/* شريط تغيير اللغات الثلاث العلوي */}
        <div className="flex justify-center mb-4">
          <div className="flex items-center gap-1.5 bg-neutral-900/90 border border-neutral-800 p-1.5 rounded-2xl shadow-2xl backdrop-blur-md">
            <button
              onClick={() => setLang('ar')}
              className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all ${
                lang === 'ar' ? 'bg-amber-500 text-neutral-950 shadow-lg shadow-amber-500/20 scale-105' : 'text-gray-400 hover:text-slate-100 hover:bg-neutral-800'
              }`}
            >
              🇸🇩/🇸🇦 العربية
            </button>
            <button
              onClick={() => setLang('am')}
              className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all ${
                lang === 'am' ? 'bg-amber-500 text-neutral-950 shadow-lg shadow-amber-500/20 scale-105' : 'text-gray-400 hover:text-slate-100 hover:bg-neutral-800'
              }`}
            >
              🇪🇹 አማርኛ
            </button>
            <button
              onClick={() => setLang('en')}
              className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all ${
                lang === 'en' ? 'bg-amber-500 text-neutral-950 shadow-lg shadow-amber-500/20 scale-105' : 'text-gray-400 hover:text-slate-100 hover:bg-neutral-800'
              }`}
            >
              🇬🇧 English
            </button>
          </div>
        </div>

        {/* Badge */}
        <div className="inline-flex items-center gap-2 bg-emerald-950/80 border border-emerald-500/30 text-emerald-400 font-semibold px-4 py-1.5 rounded-full text-xs md:text-sm backdrop-blur-md shadow-lg">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
          {t.badge}
        </div>

        {/* Main Heading */}
        <h1 className="text-4xl sm:text-6xl lg:text-7xl font-black text-slate-100 leading-tight tracking-tight font-serif drop-shadow-md">
          {t.titleLine1} <br />
          <span className="bg-gradient-to-r from-amber-400 via-amber-300 to-amber-500 bg-clip-text text-transparent underline decoration-emerald-500/60 underline-offset-8">
            {t.titleLine2}
          </span>
        </h1>

        {/* Description */}
        <p className="text-gray-200 text-base sm:text-xl max-w-2xl mx-auto font-light leading-relaxed drop-shadow">
          {t.description}
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
          <Link
            href="/menu"
            className="w-full sm:w-auto bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-neutral-950 font-bold px-8 py-4 rounded-xl transition-all duration-300 shadow-xl shadow-amber-500/20 hover:scale-105 flex items-center justify-center gap-2 text-base"
          >
            <span>📖</span> {t.menuBtn}
          </Link>
          
          <Link
            href="/menu"
            className="w-full sm:w-auto bg-emerald-600 hover:bg-emerald-500 text-white font-bold px-8 py-4 rounded-xl transition-all duration-300 shadow-xl shadow-emerald-600/30 hover:scale-105 flex items-center justify-center gap-2 text-base"
          >
            <span>🛒</span> {t.orderBtn}
          </Link>

          <Link
            href="#categories"
            className="w-full sm:w-auto border border-neutral-700 hover:border-amber-400/50 text-gray-200 hover:text-amber-400 font-medium px-8 py-4 rounded-xl transition-all duration-300 bg-neutral-900/70 backdrop-blur-md text-base"
          >
            {t.exploreBtn}
          </Link>
        </div>

        {/* Features Highlights */}
        <div className="pt-12 grid grid-cols-2 md:grid-cols-4 gap-4 border-t border-neutral-800/80 max-w-4xl mx-auto text-gray-300 text-xs sm:text-sm">
          {t.highlights.map((item, idx) => (
            <div key={idx} className="flex items-center justify-center gap-2 bg-neutral-900/60 backdrop-blur-sm p-3 rounded-xl border border-neutral-800/80 shadow-md">
              <span className="text-amber-400 text-lg">{item.icon}</span>
              <span>{item.text}</span>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}