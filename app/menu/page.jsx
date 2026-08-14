'use client';

import { useState, useEffect, useMemo } from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { db } from '@/lib/firebase';
import { collection, getDocs, query, orderBy, addDoc, serverTimestamp } from 'firebase/firestore';

// الترجمات للغات الثلاث (مع إضافة خيارات محلي وسفري)
const translations = {
  ar: {
    title: 'قائمة الطعام (المنيو)',
    subtitle: 'اختر أطباقك المفضلة وأضفها للسلة مع إمكانية تحديد نوع الطلب والملاحظات',
    searchPlaceholder: 'ابحث عن طبق...',
    allCat: 'الكل',
    sudaneseCat: '🇸🇩 المطبخ السوداني',
    ethiopianCat: '🇪🇹 المطبخ الإثيوبي',
    internationalCat: '🌐 المطبخ العالمي',
    drinksCat: '🍹 العصائر والمشروبات',
    badgeSudanese: '🇸🇩 سوداني',
    badgeEthiopian: '🇪🇹 إثيوبي',
    badgeInternational: '🌐 عالمي',
    badgeDrinks: '🍹 عصائر وحلو',
    badgeDefault: '🍲 متنوع',
    noDishes: 'لم نجد أطباق تطابق بحثك',
    currency: 'ريال',
    addToCart: 'أضف للسلة',
    cartTitle: 'سلة الطلبات',
    emptyCart: 'السلة فارغة حالياً',
    totalPrice: 'المجموع الإجمالي:',
    orderTypeLabel: 'نوع الطلب:',
    dineIn: 'مَحلي (طاولة) 🍽️',
    takeaway: 'سفري (للاستلام) 🛍️',
    tableNumberLabel: 'رقم الطاولة:',
    tableNumberPlaceholder: 'مثال: 5',
    tableRequiredAlert: 'الرجاء إدخال رقم الطاولة أولاً!',
    notesLabel: 'ملاحظات وتعديلات خاصة (اختياري):',
    notesPlaceholder: 'مثال: بدون بصل، زيادة شطة، اللحم استواء كامل...',
    checkoutBtn: 'إتمام الطلب الآن 🚀',
    sendingOrder: 'جاري تسجيل الطلب...',
    orderSuccess: 'تم تسليم الطلب بنجاح وسيتم تحويلك للواتساب!',
    cartBtn: 'السلة',
    defaultDesc: 'طبق مميز طازج محضر بأجود المكونات.',
  },
  am: {
    title: 'የምግብ ዝርዝር (ሜኑ)',
    subtitle: 'የሚወዱትን ምግብ ይምረጡና የትዕዛዝ አይነቱን እና ማስታወሻዎችን በማከል ይዘዙ',
    searchPlaceholder: 'ምግብ ፈልግ...',
    allCat: 'ሁሉም',
    sudaneseCat: '🇸🇩 የሱዳን ምግብ',
    ethiopianCat: '🇪🇹 የኢትዮጵያ ምግብ',
    internationalCat: '🌐 አለም አቀፍ',
    drinksCat: '🍹 መጠጦች እና ጣፋጮች',
    badgeSudanese: '🇸🇩 ሱዳን',
    badgeEthiopian: '🇪🇹 ኢትዮጵያ',
    badgeInternational: '🌐 አለም አቀፍ',
    badgeDrinks: '🍹 መጠጥ',
    badgeDefault: '🍲 ልዩ',
    noDishes: 'ምንም የተገኘ ምግብ የለም',
    currency: 'ሪያል',
    addToCart: 'ወደ ቅርጫት ጨምር',
    cartTitle: 'የትዕዛዝ ቅርጫት',
    emptyCart: 'ቅርጫቱ ባዶ ነው',
    totalPrice: 'ጠቅላላ ዋጋ:',
    orderTypeLabel: 'የትዕዛዝ አይነት:',
    dineIn: 'በቦታው (ጠረጴዛ) 🍽️',
    takeaway: 'ይዘው የሚሄዱ 🛍️',
    tableNumberLabel: 'የጠረጴዛ ቁጥር:',
    tableNumberPlaceholder: 'ምሳሌ: 5',
    tableRequiredAlert: 'እባክዎ የጠረጴዛ ቁጥር ያስገቡ!',
    notesLabel: 'ልዩ ማስታወሻዎች / ጥያቄዎች (አማራጭ):',
    notesPlaceholder: 'ምሳሌ: ሽንኩርት አያድርጉበት፣ በርበሬ ጨምር...',
    checkoutBtn: 'ትዕዛዝ አጠናቅቅ 🚀',
    sendingOrder: 'ትዕዛዝ በመላክ ላይ...',
    orderSuccess: 'ትዕዛዝዎ ተልኳል! ወደ ዋትስአፕ ይዛወራሉ',
    cartBtn: 'ቅርጫት',
    defaultDesc: 'በበለጸጉ ግብዓቶች የተዘጋጀ ልዩ ምግብ።',
  },
  en: {
    title: 'Food Menu',
    subtitle: 'Choose your dishes, select order type, and add any special modifications',
    searchPlaceholder: 'Search dish...',
    allCat: 'All',
    sudaneseCat: '🇸🇩 Sudanese Cuisine',
    ethiopianCat: '🇪🇹 Ethiopian Cuisine',
    internationalCat: '🌐 International',
    drinksCat: '🍹 Drinks & Sweets',
    badgeSudanese: '🇸🇩 Sudanese',
    badgeEthiopian: '🇪🇹 Ethiopian',
    badgeInternational: '🌐 International',
    badgeDrinks: '🍹 Drinks',
    badgeDefault: '🍲 Special',
    noDishes: 'No dishes found matching your search',
    currency: 'QAR',
    addToCart: 'Add to Cart',
    cartTitle: 'Shopping Cart',
    emptyCart: 'Your cart is empty',
    totalPrice: 'Total Amount:',
    orderTypeLabel: 'Order Type:',
    dineIn: 'Dine-In 🍽️',
    takeaway: 'Takeaway 🛍️',
    tableNumberLabel: 'Table Number:',
    tableNumberPlaceholder: 'e.g., 5',
    tableRequiredAlert: 'Please enter your table number first!',
    notesLabel: 'Special Notes / Modifications (Optional):',
    notesPlaceholder: 'e.g., No onions, extra spicy, well done meat...',
    checkoutBtn: 'Complete Order 🚀',
    sendingOrder: 'Sending Order...',
    orderSuccess: 'Order placed successfully! Redirecting to WhatsApp...',
    cartBtn: 'Cart',
    defaultDesc: 'A special fresh dish prepared with premium ingredients.',
  },
};

export default function MenuPage() {
  const [lang, setLang] = useState('ar');
  const t = translations[lang];

  const [dishes, setDishes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [cart, setCart] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  
  // حالات نوع الطلب ورقم الطاولة
  const [orderType, setOrderType] = useState('dine-in'); // 'dine-in' أو 'takeaway'
  const [tableNumber, setTableNumber] = useState('');
  const [orderNote, setOrderNote] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const categories = [
    { id: 'all', name: t.allCat },
    { id: 'sudanese', name: t.sudaneseCat },
    { id: 'ethiopian', name: t.ethiopianCat },
    { id: 'international', name: t.internationalCat },
    { id: 'drinks', name: t.drinksCat },
  ];

  // جلب الأطباق من قاعدة البيانات Firestore
  useEffect(() => {
    const fetchDishes = async () => {
      try {
        if (!db) return;
        const q = query(collection(db, 'dishes'), orderBy('createdAt', 'desc'));
        const querySnapshot = await getDocs(q);
        const dishesData = querySnapshot.docs.map((doc) => ({
          id: doc.id,
          ...doc.data(),
        }));
        setDishes(dishesData);
      } catch (error) {
        console.error('Error fetching dishes from Firestore: ', error);
      } finally {
        setLoading(false);
      }
    };

    fetchDishes();
  }, []);

  // تصفية الأطباق بحسب القسم والبحث
  const filteredDishes = useMemo(() => {
    return dishes.filter((dish) => {
      const matchesCategory =
        selectedCategory === 'all' || dish.category === selectedCategory;
      const matchesSearch =
        (dish.nameAr && dish.nameAr.includes(searchQuery)) ||
        (dish.nameEn && dish.nameEn.toLowerCase().includes(searchQuery.toLowerCase()));
      return matchesCategory && matchesSearch;
    });
  }, [dishes, selectedCategory, searchQuery]);

  // إدارة السلة
  const addToCart = (dish) => {
    setCart((prevCart) => {
      const existing = prevCart.find((item) => item.id === dish.id);
      if (existing) {
        return prevCart.map((item) =>
          item.id === dish.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prevCart, { ...dish, quantity: 1 }];
    });
    setIsCartOpen(true);
  };

  const updateQuantity = (id, delta) => {
    setCart((prevCart) =>
      prevCart
        .map((item) => {
          if (item.id === id) {
            const newQty = item.quantity + delta;
            return newQty > 0 ? { ...item, quantity: newQty } : null;
          }
          return item;
        })
        .filter(Boolean)
    );
  };

  const totalPrice = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );
  const totalItemsCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  // إرسال الطلب لـ Firestore والواتساب مع تحديد نوع الطلب (مَحلي / سفري)
  const handleCheckout = async () => {
    if (cart.length === 0) return;
    
    // إذا كان الطلب محلياً، يجب إدخال رقم الطاولة
    if (orderType === 'dine-in' && !tableNumber.trim()) {
      alert(t.tableRequiredAlert);
      return;
    }

    setIsSubmitting(true);

    try {
      if (!db) throw new Error('Database connection error');

      const finalTableNumber = orderType === 'takeaway' ? 'سفري (Takeaway)' : tableNumber.trim();

      // 1. إرسال الطلب لـ Firestore لتنبيه الآدمن في لوحة التحكم
      await addDoc(collection(db, 'orders'), {
        customerName: orderType === 'takeaway' ? 'Takeaway Customer' : 'Table Customer',
        tableNumber: finalTableNumber,
        orderType: orderType, // 'dine-in' أو 'takeaway'
        isTakeaway: orderType === 'takeaway',
        items: cart.map((item) => ({
          id: item.id,
          nameAr: item.nameAr || '',
          nameEn: item.nameEn || '',
          price: item.price,
          quantity: item.quantity,
        })),
        totalAmount: totalPrice,
        note: orderNote.trim(),
        status: 'pending',
        createdAt: serverTimestamp(),
      });

      // 2. تجهيز رسالة الواتساب الثنائية (عربي + إنجليزي) مع نوع الطلب بوضوح
      let message = `🛎️ *طلب جديد / New Order*\n`;
      message += `🛍️ *نوع الطلب / Type:* ${orderType === 'takeaway' ? 'سفري / Takeaway 🛍️' : 'مَحلي / Dine-in 🍽️'}\n`;
      if (orderType === 'dine-in') {
        message += `📌 *رقم الطاولة / Table No:* #${tableNumber.trim()}\n`;
      }
      message += `\n📋 *الأصناف / Items:*\n`;
      cart.forEach((item, index) => {
        message += `${index + 1}. ${item.nameAr} / ${item.nameEn || item.nameAr} × ${item.quantity} = ${item.price * item.quantity} QAR\n`;
      });
      
      if (orderNote.trim()) {
        message += `\n💬 *ملاحظات التعديلات / Special Notes:* ${orderNote.trim()}\n`;
      }

      message += `\n💰 *المجموع الإجمالي / Total:* ${totalPrice} QAR\n`;

      alert(t.orderSuccess);

      // 3. التوجيه لواتساب المطعم
      const whatsappUrl = `https://wa.me/97455590385?text=${encodeURIComponent(message)}`;
      window.open(whatsappUrl, '_blank');

      // تفريغ السلة وإغلاقها
      setCart([]);
      setTableNumber('');
      setOrderNote('');
      setIsCartOpen(false);
    } catch (error) {
      console.error('Error sending order:', error);
      alert('An error occurred while saving the order. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const getCategoryBadge = (category) => {
    switch (category) {
      case 'sudanese': return t.badgeSudanese;
      case 'ethiopian': return t.badgeEthiopian;
      case 'international': return t.badgeInternational;
      case 'drinks': return t.badgeDrinks;
      default: return t.badgeDefault;
    }
  };

  return (
    <main
      dir={lang === 'en' ? 'ltr' : 'rtl'}
      className="bg-neutral-950 min-h-screen text-slate-100 relative font-sans"
    >
      <Navbar />

      {/* Header Banner & Language Switcher */}
      <section className="pt-28 pb-12 bg-neutral-900/60 border-b border-neutral-800 text-center px-4 space-y-4">
        <div className="flex items-center justify-center gap-2">
          <button
            onClick={() => setLang('ar')}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
              lang === 'ar' ? 'bg-amber-500 text-neutral-950' : 'bg-neutral-900 border border-neutral-800 text-gray-300'
            }`}
          >
            🇸🇩/🇸🇦 العربية
          </button>
          <button
            onClick={() => setLang('am')}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
              lang === 'am' ? 'bg-amber-500 text-neutral-950' : 'bg-neutral-900 border border-neutral-800 text-gray-300'
            }`}
          >
            🇪🇹 አማርኛ
          </button>
          <button
            onClick={() => setLang('en')}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
              lang === 'en' ? 'bg-amber-500 text-neutral-950' : 'bg-neutral-900 border border-neutral-800 text-gray-300'
            }`}
          >
            🇬🇧 English
          </button>
        </div>

        <h1 className="text-3xl md:text-5xl font-black text-amber-400 mb-2">
          {t.title}
        </h1>
        <p className="text-gray-400 text-sm md:text-base max-w-xl mx-auto font-light">
          {t.subtitle}
        </p>
      </section>

      {/* Search & Filter Bar */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
        <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
          <div className="w-full md:w-80 relative">
            <input
              type="text"
              placeholder={t.searchPlaceholder}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-neutral-900 border border-neutral-800 text-sm text-slate-100 rounded-xl px-4 py-3 focus:outline-none focus:border-amber-400"
            />
            <span className={`absolute top-3 text-gray-500 ${lang === 'en' ? 'right-3' : 'left-3'}`}>
              🔍
            </span>
          </div>

          <div className="flex items-center gap-2 overflow-x-auto w-full md:w-auto pb-2 md:pb-0 scrollbar-none">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold whitespace-nowrap transition-all ${
                  selectedCategory === cat.id
                    ? 'bg-amber-500 text-neutral-950 shadow-md shadow-amber-500/20'
                    : 'bg-neutral-900 border border-neutral-800 text-gray-300 hover:border-amber-500/40'
                }`}
              >
                {cat.name}
              </button>
            ))}
          </div>
        </div>

        {/* Dishes Grid */}
        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 pt-4">
            {[...Array(6)].map((_, i) => (
              <div key={i} className="bg-neutral-900 border border-neutral-800 rounded-2xl p-6 space-y-4 animate-pulse">
                <div className="h-10 bg-neutral-800 rounded-xl w-12"></div>
                <div className="h-6 bg-neutral-800 rounded w-3/4"></div>
                <div className="h-4 bg-neutral-800 rounded w-1/2"></div>
                <div className="h-12 bg-neutral-800 rounded-xl w-full pt-4"></div>
              </div>
            ))}
          </div>
        ) : filteredDishes.length === 0 ? (
          <div className="text-center py-16 text-gray-400 space-y-2">
            <p className="text-2xl">🔍</p>
            <p className="font-semibold">{t.noDishes}</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 pt-4">
            {filteredDishes.map((dish) => (
              <div
                key={dish.id}
                className="bg-neutral-900 border border-neutral-800 hover:border-amber-500/40 rounded-2xl p-6 flex flex-col justify-between transition-all duration-300 shadow-xl"
              >
                <div className="space-y-4">
                  <div className="flex justify-between items-start">
                    {dish.image ? (
                      <img src={dish.image} alt={dish.nameAr} className="w-16 h-16 object-cover rounded-xl border border-neutral-800" />
                    ) : (
                      <span className="text-3xl p-3 bg-neutral-950 rounded-2xl border border-neutral-800">
                        🍲
                      </span>
                    )}
                    <span className="text-[11px] bg-emerald-950/60 text-emerald-400 border border-emerald-500/30 font-semibold px-2.5 py-1 rounded-full">
                      {getCategoryBadge(dish.category)}
                    </span>
                  </div>

                  <div>
                    <h3 className="text-lg font-bold text-slate-100">
                      {lang === 'en' ? (dish.nameEn || dish.nameAr) : dish.nameAr}
                    </h3>
                    <p className="text-xs text-gray-500 italic font-serif">
                      {lang === 'en' ? dish.nameAr : dish.nameEn}
                    </p>
                  </div>

                  <p className="text-xs text-gray-400 font-light leading-relaxed">
                    {dish.description || t.defaultDesc}
                  </p>
                </div>

                <div className="pt-6 mt-6 border-t border-neutral-800 flex items-center justify-between">
                  <span className="text-2xl font-black text-amber-400 font-mono">
                    {dish.price}{' '}
                    <span className="text-xs font-normal text-gray-400">{t.currency}</span>
                  </span>

                  <button
                    onClick={() => addToCart(dish)}
                    className="bg-amber-500 hover:bg-amber-400 text-neutral-950 font-bold px-4 py-2.5 rounded-xl text-xs flex items-center gap-2 transition-all active:scale-95"
                  >
                    <span>🛒</span> {t.addToCart}
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Floating Cart Button */}
      {totalItemsCount > 0 && (
        <button
          onClick={() => setIsCartOpen(true)}
          className={`fixed bottom-6 z-40 bg-amber-500 hover:bg-amber-400 text-neutral-950 font-bold px-6 py-3.5 rounded-full shadow-2xl flex items-center gap-3 transition-transform hover:scale-105 ${
            lang === 'en' ? 'right-6' : 'left-6'
          }`}
        >
          <span>🛒 {t.cartBtn}</span>
          <span className="bg-neutral-950 text-amber-400 font-mono text-xs px-2.5 py-1 rounded-full">
            {totalItemsCount}
          </span>
        </button>
      )}

      {/* Cart Drawer */}
      {isCartOpen && (
        <div className="fixed inset-0 z-50 flex justify-end bg-neutral-950/80 backdrop-blur-sm">
          <div className="w-full max-w-md bg-neutral-900 h-full p-6 flex flex-col justify-between border-r border-neutral-800 shadow-2xl overflow-y-auto">
            
            <div className="space-y-4">
              <div className="flex items-center justify-between border-b border-neutral-800 pb-4">
                <h2 className="text-xl font-bold text-amber-400 flex items-center gap-2">
                  <span>🛒</span> {t.cartTitle}
                </h2>
                <button
                  onClick={() => setIsCartOpen(false)}
                  className="text-gray-400 hover:text-white text-lg p-1"
                >
                  ✕
                </button>
              </div>

              {/* عناصر السلة */}
              <div className="space-y-4 max-h-[30vh] overflow-y-auto pr-1">
                {cart.length === 0 ? (
                  <p className="text-center py-8 text-gray-500 text-sm">
                    {t.emptyCart}
                  </p>
                ) : (
                  cart.map((item) => (
                    <div
                      key={item.id}
                      className="flex items-center justify-between bg-neutral-950 p-3 rounded-xl border border-neutral-800"
                    >
                      <div>
                        <h4 className="text-sm font-bold text-slate-100">
                          {lang === 'en' ? (item.nameEn || item.nameAr) : item.nameAr}
                        </h4>
                        <span className="text-xs text-amber-400 font-mono">
                          {item.price * item.quantity} {t.currency}
                        </span>
                      </div>

                      <div className="flex items-center gap-2 bg-neutral-900 border border-neutral-800 rounded-lg px-2 py-1">
                        <button
                          onClick={() => updateQuantity(item.id, -1)}
                          className="text-amber-400 font-bold text-sm px-1.5"
                        >
                          -
                        </button>
                        <span className="text-xs font-mono px-2">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() => updateQuantity(item.id, 1)}
                          className="text-amber-400 font-bold text-sm px-1.5"
                        >
                          +
                        </button>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>

            {cart.length > 0 && (
              <div className="border-t border-neutral-800 pt-4 space-y-4">
                
                {/* اختيار نوع الطلب (مَحلي أو سفري) */}
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-amber-400">
                    {t.orderTypeLabel}
                  </label>
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={() => setOrderType('dine-in')}
                      className={`py-2 px-3 rounded-xl text-xs font-bold border transition-all ${
                        orderType === 'dine-in'
                          ? 'bg-blue-600 text-white border-blue-500 shadow-md'
                          : 'bg-neutral-950 text-gray-300 border-neutral-800'
                      }`}
                    >
                      {t.dineIn}
                    </button>
                    <button
                      type="button"
                      onClick={() => setOrderType('takeaway')}
                      className={`py-2 px-3 rounded-xl text-xs font-bold border transition-all ${
                        orderType === 'takeaway'
                          ? 'bg-purple-600 text-white border-purple-500 shadow-md'
                          : 'bg-neutral-950 text-gray-300 border-neutral-800'
                      }`}
                    >
                      {t.takeaway}
                    </button>
                  </div>
                </div>

                {/* إدخال رقم الطاولة (يظهر فقط إذا كان الطلب محلياً) */}
                {orderType === 'dine-in' && (
                  <div className="space-y-1.5 animate-fadeIn">
                    <label className="text-xs font-bold text-amber-400">
                      {t.tableNumberLabel}
                    </label>
                    <input
                      type="text"
                      placeholder={t.tableNumberPlaceholder}
                      value={tableNumber}
                      onChange={(e) => setTableNumber(e.target.value)}
                      className="w-full bg-neutral-950 border border-neutral-800 text-sm text-slate-100 rounded-xl px-4 py-3 focus:outline-none focus:border-amber-400 font-mono"
                    />
                  </div>
                )}

                {/* خانة ملاحظات التعديلات الخاصة */}
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-neutral-300">
                    {t.notesLabel}
                  </label>
                  <textarea
                    rows="2"
                    placeholder={t.notesPlaceholder}
                    value={orderNote}
                    onChange={(e) => setOrderNote(e.target.value)}
                    className="w-full bg-neutral-950 border border-neutral-800 text-xs text-slate-100 rounded-xl p-3 focus:outline-none focus:border-amber-400 resize-none"
                  ></textarea>
                </div>

                <div className="flex items-center justify-between text-base font-bold pt-1">
                  <span>{t.totalPrice}</span>
                  <span className="text-xl text-amber-400 font-mono">
                    {totalPrice} {t.currency}
                  </span>
                </div>

                <button
                  onClick={handleCheckout}
                  disabled={isSubmitting}
                  className="w-full bg-gradient-to-r from-emerald-600 to-emerald-500 hover:from-emerald-500 hover:to-emerald-400 disabled:opacity-50 text-white font-bold py-3.5 rounded-xl transition-all shadow-lg text-center block"
                >
                  {isSubmitting ? t.sendingOrder : t.checkoutBtn}
                </button>
              </div>
            )}

          </div>
        </div>
      )}

      <Footer />
    </main>
  );
}