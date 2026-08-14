'use client';
import { useState } from 'react';
import Link from 'next/link';

// بيانات الأطباق مترجمة للغات الثلاث
const content = {
  ar: {
    badge: 'اختيارات مميزة',
    title: 'الأطباق الأكثر طلباً',
    viewAll: 'عرض كل الأطباق في المنيو',
    currency: 'ريال',
    orderBtn: 'اطلب الآن',
    dishes: [
      {
        id: '1',
        name: 'شية لحم سودانية',
        subName: 'Sudanese Grilled Meat',
        price: 35,
        category: 'سوداني',
        description: 'قطع لحم طازجة متبلة بخلطتنا الخاصة ومطهوة على الفحم مباشرة.',
        badge: 'الأكثر طلباً 🔥',
      },
      {
        id: '2',
        name: 'تيبس إثيوبي فاخر',
        subName: 'Ethiopian Beef Tibs',
        price: 40,
        category: 'إثيوبي',
        description: 'شرائح لحم بقري محمرة مع الفلفل والأعشاب الإثيوبية العطرية.',
        badge: 'توصية الشيف 👨‍🍳',
      },
      {
        id: '3',
        name: 'مشوي مشكل سيجنت',
        subName: 'Segenet Mix Grill',
        price: 65,
        category: 'عالمي',
        description: 'تشكيلة ممتازة من كباب، كفتة، ورِيش مع المقبلات والصلصات الخاصة.',
        badge: 'طبق العائلة 👑',
      },
    ]
  },
  am: {
    badge: 'ልዩ ምርጫዎች',
    title: 'በብዛት የሚጠየቁ ምግቦች',
    viewAll: 'ሁሉንም ምግቦች በምናሌው ውስጥ ይመልከቱ',
    currency: 'ሪያል',
    orderBtn: 'አሁን ያዝዙ',
    dishes: [
      {
        id: '1',
        name: 'የሱዳን የፍም ጥብስ',
        subName: 'Sudanese Grilled Meat',
        price: 35,
        category: 'ሱዳናዊ',
        description: 'በልዩ ቅመም የተዘጋጀና በከሰል ላይ በቀጥታ የተጠበሰ ትኩስ የስጋ ቁርጥራጭ።',
        badge: 'በብዛት የተጠየቀ 🔥',
      },
      {
        id: '2',
        name: 'ልዩ የኢትዮጵያ ጥብስ',
        subName: 'Ethiopian Beef Tibs',
        price: 40,
        category: 'ኢትዮጵያዊ',
        description: 'ከمرة ቃሪያ እና ከዕፅዋት ጋር የተጠበሰ የተመረጠ የቄር ስጋ።',
        badge: 'የሼፍ ምርጫ 👨‍🍳',
      },
      {
        id: '3',
        name: 'የሲግኔት ድብልቅ ግሪል',
        subName: 'Segenet Mix Grill',
        price: 65,
        category: 'አለም አቀፍ',
        description: 'kebabs፣ kofta እና ከልዩ ሰላጣዎች ጋር የቀረበ አስደናቂ የስጋ ምርጫ።',
        badge: 'የቤተሰብ ምግብ 👑',
      },
    ]
  },
  en: {
    badge: 'FEATURED SELECTIONS',
    title: 'Most Popular Dishes',
    viewAll: 'View all dishes in the menu',
    currency: 'QAR',
    orderBtn: 'Order Now',
    dishes: [
      {
        id: '1',
        name: 'Sudanese Grilled Meat',
        subName: 'Shiya Lahm',
        price: 35,
        category: 'Sudanese',
        description: 'Fresh meat chunks marinated in our special blend and cooked directly over charcoal.',
        badge: 'Most Popular 🔥',
      },
      {
        id: '2',
        name: 'Ethiopian Beef Tibs',
        subName: 'Traditional Tibs',
        price: 40,
        category: 'Ethiopian',
        description: 'Sautéed beef slices tossed with peppers and aromatic Ethiopian herbs.',
        badge: "Chef's Choice 👨‍🍳",
      },
      {
        id: '3',
        name: 'Segenet Mix Grill',
        subName: 'Signature Platters',
        price: 65,
        category: 'International',
        description: 'An excellent assortment of kebab, kufta, and ribs served with special sauces.',
        badge: 'Family Special 👑',
      },
    ]
  }
};

export default function Featured() {
  const [lang, setLang] = useState('ar');
  const t = content[lang];

  return (
    <section 
      id="featured" 
      dir={lang === 'en' ? 'ltr' : 'rtl'}
      className="py-24 bg-gradient-to-b from-neutral-950 via-neutral-900 to-neutral-950 relative border-t border-neutral-900 overflow-hidden"
    >
      {/* إضاءة خلفية جمالية */}
      <div className="absolute top-1/3 right-10 w-80 h-80 bg-amber-500/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header with Language Switcher */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-16 pb-8 border-b border-neutral-800/80 gap-6">
          
          <div className="space-y-3">
            <span className="inline-block text-amber-400 text-xs font-bold tracking-widest uppercase px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/20">
              {t.badge}
            </span>
            <h2 className="text-3xl md:text-5xl font-black text-slate-100 font-serif">
              {t.title}
            </h2>
            <Link 
              href="/menu" 
              className="text-amber-400 hover:text-amber-300 font-semibold text-xs flex items-center gap-2 group pt-2 inline-flex"
            >
              <span>{t.viewAll}</span>
              <span className={`transform group-hover:${lang === 'en' ? 'translate-x-1.5' : '-translate-x-1.5'} transition-transform`}>
                {lang === 'en' ? '→' : '←'}
              </span>
            </Link>
          </div>

          {/* زر تغيير اللغات الثلاث */}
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

        {/* Dishes Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {t.dishes.map((dish) => (
            <div 
              key={dish.id}
              className="bg-gradient-to-b from-neutral-900/90 to-neutral-900 border border-neutral-800 rounded-3xl p-7 flex flex-col justify-between hover:border-amber-500/60 transition-all duration-500 hover:-translate-y-2 shadow-2xl group relative overflow-hidden"
            >
              {/* تأثير إضاءة خفيفة عند تمرير الفأرة */}
              <div className="absolute inset-0 bg-gradient-to-t from-amber-500/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />

              <div className="space-y-5 relative z-10">
                {/* Header & Badge */}
                <div className="flex items-center justify-between">
                  <span className="bg-amber-500/10 border border-amber-500/30 text-amber-400 text-xs font-bold px-3 py-1 rounded-full shadow-inner">
                    {dish.badge}
                  </span>
                  <span className="text-xs text-emerald-400 font-semibold px-2.5 py-1 rounded-lg bg-emerald-950/40 border border-emerald-500/20">
                    {dish.category}
                  </span>
                </div>

                {/* Title */}
                <div>
                  <h3 className="text-xl font-bold text-slate-100 group-hover:text-amber-400 transition-colors font-serif">
                    {dish.name}
                  </h3>
                  <span className="text-xs text-gray-400 font-serif italic mt-0.5 block">
                    {dish.subName}
                  </span>
                </div>

                {/* Description */}
                <p className="text-gray-300 text-xs leading-relaxed font-light">
                  {dish.description}
                </p>
              </div>

              {/* Price & Action */}
              <div className="pt-6 mt-8 border-t border-neutral-800/80 flex items-center justify-between relative z-10">
                <div>
                  <div className="text-amber-400 text-xs mb-1 tracking-widest">
                    ★★★★★
                  </div>
                  <div className="flex items-baseline gap-1">
                    <span className="text-2xl font-black text-amber-400 font-mono">
                      {dish.price}
                    </span>
                    <span className="text-xs font-normal text-gray-400">
                      {t.currency}
                    </span>
                  </div>
                </div>

                <Link
                  href="/menu"
                  className="bg-amber-500 hover:bg-amber-400 text-neutral-950 font-bold px-5 py-3 rounded-2xl text-xs flex items-center gap-2 transition-all shadow-lg shadow-amber-500/20 hover:scale-105 active:scale-95"
                >
                  <span>🛒</span> {t.orderBtn}
                </Link>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}