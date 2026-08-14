'use client';
import { useState } from 'react';
import Navbar from '@/components/Navbar'; // تأكد من مسار النافبار لديك
import Footer from '@/components/Footer'; // تأكد من مسار الفوتر لديك

// قاموس الترجمات الخاص بصفحة تواصل معنا للغات الثلاث
const content = {
  ar: {
    badge: 'تواصل معنا',
    title: 'نحن هنا لخدمتكم دائماً',
    desc: 'لديك استفسار، ملاحظة، أو تريد طلب وجبة خاصة لعزيمة؟ لا تتردد في مراسلتنا أو الاتصال بنا مباشرة.',
    infoCards: {
      addressTitle: 'عنوان المطعم',
      addressVal: 'معيذر، الشارع التجاري مقابل بالمز مول، الدوحة، قطر',
      phoneTitle: 'اتصل بنا مباشرة',
      phoneVal: '+974 72153780',
      hoursTitle: 'أوقات العمل',
      hoursVal: 'يومياً: 11:00 ص - 12:00 م (الجمعة من 1:00 م)'
    },
    form: {
      name: 'الاسم الكامل',
      phone: 'رقم الهاتف / واتساب',
      message: 'رسالتك أو طلبك',
      send: 'إرسال الرسالة عبر واتساب 💬',
      success: 'تم إعداد رسالتك بنجاح! سيتم تحويلك الآن إلى واتساب...'
    }
  },
  am: {
    badge: 'ያግኙን',
    title: 'ለማገልገል ሁልጊዜ ዝግጁ ነን',
    desc: 'ጥያቄ፣ አስተያየት አለዎት ወይስ ለልዩ ድግስ ምግብ ማዘዝ ይፈልጋሉ? ከኛ ጋር ለመነጋገር አያመንቱ።',
    infoCards: {
      addressTitle: 'የሬስቶራንቱ አድራሻ',
      addressVal: 'መይዘር፣ የንግድ መንገድ፣ ከፓልምስ ሞል ፊት ለፊት',
      phoneTitle: 'ቀጥታ ይደውሉልን',
      phoneVal: '+974 72153780',
      hoursTitle: 'የስራ ሰዓታት',
      hoursVal: 'በየቀኑ: 11:00 ጠዋት - 6:00 ማታ'
    },
    form: {
      name: 'ሙሉ ስም',
      phone: 'ስልክ ቁጥር / ዋትስአፕ',
      message: 'መልእክትዎ ወይም ትዕዛዝዎ',
      send: 'መልእክት በዋትስአፕ ይላኩ 💬',
      success: 'መልእክትዎ ተዘጋጅቷል! ወደ ዋትስአፕ እየተዛወሩ ነው...'
    }
  },
  en: {
    badge: 'Contact Us',
    title: 'We Are Always Here For You',
    desc: 'Have a question, feedback, or want to order catering for an event? Feel free to reach out or call us directly.',
    infoCards: {
      addressTitle: 'Restaurant Address',
      addressVal: 'Maizher, Commercial Street, Opposite Palmz Mall, Doha, Qatar',
      phoneTitle: 'Call Us Directly',
      phoneVal: '+974 72153780',
      hoursTitle: 'Working Hours',
      hoursVal: 'Daily: 11:00 AM - 12:00 AM (Friday from 1:00 PM)'
    },
    form: {
      name: 'Full Name',
      phone: 'Phone Number / WhatsApp',
      message: 'Your Message or Order',
      send: 'Send Message via WhatsApp 💬',
      success: 'Your message is ready! Redirecting to WhatsApp...'
    }
  }
};

export default function ContactPage() {
  const [lang, setLang] = useState('ar');
  const t = content[lang];

  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    message: ''
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    const text = encodeURIComponent(
      `*اسم العميل:* ${formData.name}\n*رقم الهاتـف:* ${formData.phone}\n*الرسالة:* ${formData.message}`
    );
    window.open(`https://wa.me/97472153780?text=${text}`, '_blank');
  };

  return (
    <div className="bg-neutral-950 min-h-screen text-slate-100 selection:bg-amber-500 selection:text-neutral-950">
      {/* النافبار */}
      <Navbar />

      <main dir={lang === 'en' ? 'ltr' : 'rtl'} className="pt-32 pb-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        
        {/* شريط اختيار اللغات العلوي */}
        <div className="flex justify-center mb-10">
          <div className="flex items-center gap-1.5 bg-neutral-900 border border-neutral-800 p-1.5 rounded-2xl shadow-xl backdrop-blur-md">
            <button
              onClick={() => setLang('ar')}
              className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all ${
                lang === 'ar' ? 'bg-amber-500 text-neutral-950 shadow-md' : 'text-gray-400 hover:text-white'
              }`}
            >
              🇸🇩/🇸🇦 العربية
            </button>
            <button
              onClick={() => setLang('am')}
              className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all ${
                lang === 'am' ? 'bg-amber-500 text-neutral-950 shadow-md' : 'text-gray-400 hover:text-white'
              }`}
            >
              🇪🇹 አማርኛ
            </button>
            <button
              onClick={() => setLang('en')}
              className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all ${
                lang === 'en' ? 'bg-amber-500 text-neutral-950 shadow-md' : 'text-gray-400 hover:text-white'
              }`}
            >
              🇬🇧 English
            </button>
          </div>
        </div>

        {/* عنوان الصفحة */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <div className="inline-flex items-center gap-2 bg-emerald-950/60 border border-emerald-500/30 text-emerald-400 font-semibold px-4 py-1.5 rounded-full text-xs md:text-sm">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            {t.badge}
          </div>
          <h1 className="text-4xl sm:text-5xl font-black font-serif tracking-tight">
            {t.title}
          </h1>
          <p className="text-gray-400 text-base sm:text-lg font-light leading-relaxed">
            {t.desc}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          
          {/* معلومات التواصل */}
          <div className="space-y-6">
            <div className="bg-neutral-900/60 border border-neutral-800 p-6 rounded-2xl flex items-start gap-4 shadow-lg backdrop-blur-sm">
              <span className="text-3xl p-3 bg-amber-500/10 border border-amber-500/30 rounded-xl">📍</span>
              <div>
                <h3 className="font-bold text-lg text-amber-400">{t.infoCards.addressTitle}</h3>
                <p className="text-gray-300 text-sm mt-1">{t.infoCards.addressVal}</p>
              </div>
            </div>

            <div className="bg-neutral-900/60 border border-neutral-800 p-6 rounded-2xl flex items-start gap-4 shadow-lg backdrop-blur-sm">
              <span className="text-3xl p-3 bg-amber-500/10 border border-amber-500/30 rounded-xl">📞</span>
              <div>
                <h3 className="font-bold text-lg text-amber-400">{t.infoCards.phoneTitle}</h3>
                <p dir="ltr" className="text-amber-300 font-mono text-base font-bold mt-1 inline-block">{t.infoCards.phoneVal}</p>
              </div>
            </div>

            <div className="bg-neutral-900/60 border border-neutral-800 p-6 rounded-2xl flex items-start gap-4 shadow-lg backdrop-blur-sm">
              <span className="text-3xl p-3 bg-amber-500/10 border border-amber-500/30 rounded-xl">⏰</span>
              <div>
                <h3 className="font-bold text-lg text-amber-400">{t.infoCards.hoursTitle}</h3>
                <p className="text-gray-300 text-sm mt-1">{t.infoCards.hoursVal}</p>
              </div>
            </div>
          </div>

          {/* نموذج المراسلة المباشرة عبر واتساب */}
          <div className="bg-neutral-900/80 border border-neutral-800 p-8 rounded-3xl shadow-2xl backdrop-blur-md">
            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label className="block text-xs font-bold text-gray-300 mb-2">{t.form.name}</label>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full bg-neutral-950 border border-neutral-800 rounded-xl px-4 py-3 text-sm text-slate-100 focus:outline-none focus:border-amber-400 transition-colors"
                  placeholder="أدخل اسمك هنا..."
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-300 mb-2">{t.form.phone}</label>
                <input
                  type="tel"
                  required
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  className="w-full bg-neutral-950 border border-neutral-800 rounded-xl px-4 py-3 text-sm text-slate-100 focus:outline-none focus:border-amber-400 transition-colors"
                  placeholder="+974 ..."
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-300 mb-2">{t.form.message}</label>
                <textarea
                  required
                  rows="4"
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="w-full bg-neutral-950 border border-neutral-800 rounded-xl px-4 py-3 text-sm text-slate-100 focus:outline-none focus:border-amber-400 transition-colors resize-none"
                  placeholder="اكتب استفسارك أو طلبك هنا..."
                />
              </div>

              <button
                type="submit"
                className="w-full bg-emerald-600 hover:bg-emerald-500 text-white font-bold py-4 rounded-xl transition-all shadow-xl shadow-emerald-600/30 flex items-center justify-center gap-2 text-base cursor-pointer hover:scale-[1.02]"
              >
                {t.form.send}
              </button>
            </form>
          </div>

        </div>
      </main>

      {/* الفوتر */}
      <Footer />
    </div>
  );
}