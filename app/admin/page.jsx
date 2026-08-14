'use client';

import { useState, useEffect, useMemo, useRef } from 'react';
import { db } from '../../lib/firebase';
import {
  collection,
  addDoc,
  getDocs,
  doc,
  updateDoc,
  deleteDoc,
  serverTimestamp,
  query,
  orderBy,
  onSnapshot
} from 'firebase/firestore';
import { DishesData } from '../../lib/dishesData';

// النصوص المترجمة للغات الثلاث
const translations = {
  ar: {
    dashboardTitle: 'لوحة التحكم الإدارية',
    navMenu: 'إدارة المنيو والأطباق 🍲',
    navOrders: 'طلبات الزبائن المباشرة 🛎️',
    totalDishes: 'إجمالي الأصناف:',
    dish: 'طبق',
    reuploadMenu: 'إعادة رفع المنيو 🚀',
    editTitle: '✏️ تعديل بيانات الطبق',
    addTitle: '➕ إضافة طبق جديد',
    cancelEdit: 'إلغاء التعديل',
    nameAr: 'اسم الطبق (عربي)',
    nameEn: 'اسم الطبق (إنجليزي)',
    price: 'السعر (ريال)',
    category: 'القسم',
    imageUrl: 'رابط الصورة (اختياري)',
    description: 'الوصف',
    save: 'حفظ ونشر الطبق ➕',
    update: 'تحديث البيانات 🔄',
    saving: 'جاري الحفظ...',
    registeredDishes: '📋 قائمة الأصناف المسجلة',
    searchPlaceholder: 'ابحث بالاسم...',
    allCategories: 'جميع الأقسام',
    sudaneseCat: 'سوداني',
    ethiopianCat: 'إثيوبي',
    internationalCat: 'عالمي',
    drinksCat: 'مشروبات وحلو',
    thAr: 'الاسم بالعربي',
    thEn: 'الاسم بالإنجليزية',
    thPrice: 'السعر',
    thCategory: 'القسم',
    thStatus: 'التوفر',
    thActions: 'الإجراءات',
    available: 'متوفر ✅',
    unavailable: 'غير متوفر ❌',
    editBtn: 'تعديل',
    deleteBtn: 'حذف',
    ordersTitle: 'طلبات الطاولات والزبائن 🛎️',
    tableNo: 'رقم الطاولة / النوع',
    orderItems: 'الأصناف المطلوبة',
    orderNotes: 'نوع الطلب وملاحظات الزبون',
    orderStatus: 'حالة الطلب',
    statusPending: 'جديد 🚨',
    statusPreparing: 'قيد التحضير 👨‍🍳',
    statusServed: 'تم التقديم ✅',
    noOrders: 'لا توجد طلبات جديدة حالياً',
    audioAlertTitle: '🔊 التنبيه الصوتي:',
    soundEnabled: 'التنبيه مفعل',
    enableSound: 'تفعيل الصوت 🔔',
    newOrderAlert: '🚨 وصل طلب جديد الآن!',
    backToHome: 'العودة للموقع 🌐',
    dineIn: 'مَحلي 🍽️',
    takeaway: 'سفري 🛍️',
  },
  am: {
    dashboardTitle: 'የአስተዳደር ፓነል',
    navMenu: 'የምግብ ዝርዝር አስተዳደር 🍲',
    navOrders: 'የቀጥታ ትዕዛዞች 🛎️',
    totalDishes: 'አጠቃላይ ምግቦች:',
    dish: 'ምግብ',
    reuploadMenu: 'ሜኑ እንደገና ስቀል 🚀',
    editTitle: '✏️ የምግብ መረጃ አርትዕ',
    addTitle: '➕ አዲስ ምግብ ጨምር',
    cancelEdit: 'ሰርዝ',
    nameAr: 'የምግብ ስም (አረብኛ)',
    nameEn: 'የምግብ ስም (እንግሊዝኛ)',
    price: 'ዋጋ (ሪያል)',
    category: 'ምድብ',
    imageUrl: 'የምስል ሊንክ (አማራጭ)',
    description: 'መግለጫ',
    save: 'ምግብ አስቀምጥ ➕',
    update: 'መረጃ አዘምን 🔄',
    saving: 'በማስቀመጥ ላይ...',
    registeredDishes: '📋 የተመዘገቡ ምግቦች',
    searchPlaceholder: 'በስም ፈልግ...',
    allCategories: 'ሁሉም ምድቦች',
    sudaneseCat: 'ሱዳን',
    ethiopianCat: 'ኢትዮጵያ',
    internationalCat: 'አለም አቀፍ',
    drinksCat: 'መጠጦች',
    thAr: 'ስም (አረብኛ)',
    thEn: 'ስም (እንግሊዝኛ)',
    thPrice: 'ዋጋ',
    thCategory: 'ምድብ',
    thStatus: 'ሁኔታ',
    thActions: 'እርምጃዎች',
    available: 'አለ ✅',
    unavailable: 'የለም ❌',
    editBtn: 'አርትዕ',
    deleteBtn: 'ሰርዝ',
    ordersTitle: 'የጠረጴዛ እና ትዕዛዞች 🛎️',
    tableNo: 'የጠረጴዛ ቁጥር / አይነት',
    orderItems: 'የተጠየቁ ምግቦች',
    orderNotes: 'የትዕዛዝ አይነት እና ማስታወሻዎች',
    orderStatus: 'የትዕዛዝ ሁኔታ',
    statusPending: 'አዲስ 🚨',
    statusPreparing: 'በዝግጅት ላይ 👨‍🍳',
    statusServed: 'ቀርቧል ✅',
    noOrders: 'ምንም አዲስ ትዕዛዝ የለም',
    audioAlertTitle: '🔊 የድምፅ ማሳወቂያ:',
    soundEnabled: 'ድምፅ በርቷል',
    enableSound: 'ድምፅ አብራ 🔔',
    newOrderAlert: '🚨 አዲስ ትዕዛዝ ደርሷል!',
    backToHome: 'ወደ ዋናው ገጽ 🌐',
    dineIn: 'በቦታው 🍽️',
    takeaway: 'ይዘው የሚሄዱ 🛍️',
  },
  en: {
    dashboardTitle: 'Admin Dashboard',
    navMenu: 'Menu Management 🍲',
    navOrders: 'Live Orders 🛎️',
    totalDishes: 'Total Dishes:',
    dish: 'dishes',
    reuploadMenu: 'Re-upload Menu 🚀',
    editTitle: '✏️ Edit Dish',
    addTitle: '➕ Add New Dish',
    cancelEdit: 'Cancel Edit',
    nameAr: 'Dish Name (Arabic)',
    nameEn: 'Dish Name (English)',
    price: 'Price (QAR)',
    category: 'Category',
    imageUrl: 'Image URL (Optional)',
    description: 'Description',
    save: 'Save Dish ➕',
    update: 'Update Dish 🔄',
    saving: 'Saving...',
    registeredDishes: '📋 Registered Dishes',
    searchPlaceholder: 'Search name...',
    allCategories: 'All Categories',
    sudaneseCat: 'Sudanese',
    ethiopianCat: 'Ethiopian',
    internationalCat: 'International',
    drinksCat: 'Drinks & Sweets',
    thAr: 'Arabic Name',
    thEn: 'English Name',
    thPrice: 'Price',
    thCategory: 'Category',
    thStatus: 'Status',
    thActions: 'Actions',
    available: 'Available ✅',
    unavailable: 'Out of Stock ❌',
    editBtn: 'Edit',
    deleteBtn: 'Delete',
    ordersTitle: 'Live Orders & Tables 🛎️',
    tableNo: 'Table / Type',
    orderItems: 'Ordered Items',
    orderTypeAndNotes: 'Order Type & Notes',
    orderStatus: 'Order Status',
    statusPending: 'New 🚨',
    statusPreparing: 'Preparing 👨‍🍳',
    statusServed: 'Served ✅',
    noOrders: 'No active orders right now',
    audioAlertTitle: '🔊 Sound Alert:',
    soundEnabled: 'Audio Enabled',
    enableSound: 'Enable Sound 🔔',
    newOrderAlert: '🚨 New Order Received!',
    backToHome: 'Back to Website 🌐',
    dineIn: 'Dine-In 🍽️',
    takeaway: 'Takeaway 🛍️',
  },
};

export default function AdminPage() {
  const [lang, setLang] = useState('ar');
  const t = translations[lang];

  const [activeTab, setActiveTab] = useState('menu');
  const [dishes, setDishes] = useState([]);
  const [orders, setOrders] = useState([]);
  const [loadingDishes, setLoadingDishes] = useState(true);

  const [soundAllowed, setSoundAllowed] = useState(false);
  const isFirstLoad = useRef(true);

  const [editingId, setEditingId] = useState(null);
  const [dishForm, setDishForm] = useState({
    nameAr: '',
    nameEn: '',
    price: '',
    category: 'sudanese',
    description: '',
    image: '',
    isAvailable: true,
  });

  const [saving, setSaving] = useState(false);
  const [uploadingAll, setUploadingAll] = useState(false);
  const [adminSearch, setAdminSearch] = useState('');
  const [adminCategory, setAdminCategory] = useState('all');

  const playHighBeepAlert = () => {
    try {
      const audioCtx = new (window.AudioContext || window.webkitAudioContext)();
      const playBeep = (freq, duration, delay) => {
        setTimeout(() => {
          const osc = audioCtx.createOscillator();
          const gain = audioCtx.createGain();
          osc.type = 'sawtooth';
          osc.frequency.value = freq;
          gain.gain.value = 1.0;
          osc.connect(gain);
          gain.connect(audioCtx.destination);
          osc.start();
          osc.stop(audioCtx.currentTime + duration);
        }, delay);
      };
      playBeep(880, 0.2, 0);
      playBeep(1200, 0.2, 250);
      playBeep(880, 0.2, 500);
      playBeep(1200, 0.4, 750);
    } catch (e) {
      console.error('Audio error:', e);
    }
  };

  useEffect(() => {
    if (!db) return;

    const q = query(collection(db, 'orders'), orderBy('createdAt', 'desc'));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const ordersData = snapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));
      setOrders(ordersData);

      if (isFirstLoad.current) {
        isFirstLoad.current = false;
        return;
      }

      snapshot.docChanges().forEach((change) => {
        if (change.type === 'added') {
          const orderData = change.doc.data();
          if (!orderData.status || orderData.status === 'pending') {
            playHighBeepAlert();
            alert(t.newOrderAlert);
          }
        }
      });
    });

    return () => unsubscribe();
  }, [lang]);

  const fetchDishes = async () => {
    setLoadingDishes(true);
    try {
      if (!db) return;
      const q = query(collection(db, 'dishes'), orderBy('createdAt', 'desc'));
      const querySnapshot = await getDocs(q);
      const data = querySnapshot.docs.map((docSnap) => ({
        id: docSnap.id,
        isAvailable: true,
        ...docSnap.data(),
      }));
      setDishes(data);
    } catch (error) {
      console.error('Error fetching dishes:', error);
    } finally {
      setLoadingDishes(false);
    }
  };

  useEffect(() => {
    fetchDishes();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);

    try {
      if (!db) throw new Error('Database error');

      const payload = {
        ...dishForm,
        price: Number(dishForm.price),
      };

      if (editingId) {
        await updateDoc(doc(db, 'dishes', editingId), payload);
        alert('تم التحديث بنجاح!');
      } else {
        await addDoc(collection(db, 'dishes'), {
          ...payload,
          createdAt: serverTimestamp(),
        });
        alert('تم إضافة الطبق بنجاح! 🎉');
      }

      resetForm();
      fetchDishes();
    } catch (error) {
      console.error('Error saving:', error);
    } finally {
      setSaving(false);
    }
  };

  const handleEdit = (dish) => {
    setEditingId(dish.id);
    setDishForm({
      nameAr: dish.nameAr || '',
      nameEn: dish.nameEn || '',
      price: dish.price || '',
      category: dish.category || 'sudanese',
      description: dish.description || '',
      image: dish.image || '',
      isAvailable: dish.isAvailable !== undefined ? dish.isAvailable : true,
    });
  };

  const handleDelete = async (id, name) => {
    if (!confirm(`هل أنت متأكد من حذف (${name})؟`)) return;
    try {
      if (!db) throw new Error('قاعدة البيانات غير متصلة');
      await deleteDoc(doc(db, 'dishes', id));
      alert('تم الحذف بنجاح 🗑️');
      fetchDishes();
    } catch (error) {
      console.error('Error deleting dish:', error);
      alert(`فشل الحذف! تأكد من صلاحيات قاعدة البيانات (Firestore Rules):\n${error.message}`);
    }
  };

  const toggleAvailability = async (dish) => {
    try {
      const newStatus = !dish.isAvailable;
      await updateDoc(doc(db, 'dishes', dish.id), { isAvailable: newStatus });
      setDishes((prev) =>
        prev.map((item) => (item.id === dish.id ? { ...item, isAvailable: newStatus } : item))
      );
    } catch (error) {
      console.error('Error updating status:', error);
    }
  };

  const updateOrderStatus = async (orderId, newStatus) => {
    try {
      await updateDoc(doc(db, 'orders', orderId), { status: newStatus });
    } catch (error) {
      console.error('Error updating order status:', error);
    }
  };

  const resetForm = () => {
    setEditingId(null);
    setDishForm({
      nameAr: '',
      nameEn: '',
      price: '',
      category: 'sudanese',
      description: '',
      image: '',
      isAvailable: true,
    });
  };

  const handleUploadAllDishes = async () => {
    if (!confirm('هل أنت متأكد من إعادة رفع المنيو بالكامل؟')) return;
    setUploadingAll(true);
    try {
      let count = 0;
      for (const dishItem of DishesData.allDishes) {
        await addDoc(collection(db, 'dishes'), {
          ...dishItem,
          isAvailable: true,
          createdAt: serverTimestamp(),
        });
        count++;
      }
      alert(`تم رفع ${count} طبق بنجاح! 🚀`);
      fetchDishes();
    } catch (error) {
      console.error('Error uploading menu:', error);
    } finally {
      setUploadingAll(false);
    }
  };

  const enableAudio = () => {
    setSoundAllowed(true);
    playHighBeepAlert();
  };

  const filteredDishes = useMemo(() => {
    return dishes.filter((d) => {
      const matchesCat = adminCategory === 'all' || d.category === adminCategory;
      const matchesSearch =
        (d.nameAr && d.nameAr.includes(adminSearch)) ||
        (d.nameEn && d.nameEn.toLowerCase().includes(adminSearch.toLowerCase()));
      return matchesCat && matchesSearch;
    });
  }, [dishes, adminCategory, adminSearch]);

  return (
    <div
      dir={lang === 'en' ? 'ltr' : 'rtl'}
      className="bg-neutral-950 min-h-screen text-slate-100 flex font-sans"
    >
      {/* 1. الشريط الجانبي (Sidebar) */}
      <aside className="w-64 bg-neutral-900 border-r border-neutral-800 hidden md:flex flex-col justify-between p-6 shrink-0 fixed h-full z-20">
        <div className="space-y-8">
          <div>
            <h2 className="text-lg font-black text-amber-400 tracking-tight">
              {t.dashboardTitle}
            </h2>
            <p className="text-[11px] text-gray-400 mt-1">Segenet Restaurant System</p>
          </div>

          <nav className="space-y-2">
            <button
              onClick={() => setActiveTab('menu')}
              className={`w-full text-start px-4 py-3 rounded-xl text-xs font-bold transition-all flex items-center gap-3 ${
                activeTab === 'menu'
                  ? 'bg-amber-500 text-neutral-950 shadow-lg shadow-amber-500/20'
                  : 'text-gray-300 hover:bg-neutral-800'
              }`}
            >
              <span>🍲</span> {t.navMenu}
            </button>
            <button
              onClick={() => setActiveTab('orders')}
              className={`w-full text-start px-4 py-3 rounded-xl text-xs font-bold transition-all flex items-center gap-3 relative ${
                activeTab === 'orders'
                  ? 'bg-amber-500 text-neutral-950 shadow-lg shadow-amber-500/20'
                  : 'text-gray-300 hover:bg-neutral-800'
              }`}
            >
              <span>🛎️</span> {t.navOrders}
              {orders.filter((o) => !o.status || o.status === 'pending').length > 0 && (
                <span className="absolute left-3 bg-rose-500 text-white text-[10px] px-2 py-0.5 rounded-full font-mono animate-bounce">
                  {orders.filter((o) => !o.status || o.status === 'pending').length}
                </span>
              )}
            </button>
          </nav>
        </div>

        <div className="border-t border-neutral-800 pt-4">
          <a
            href="/menu"
            className="block text-center bg-neutral-950 hover:bg-neutral-800 border border-neutral-800 text-gray-300 py-2.5 rounded-xl text-xs font-bold transition-all"
          >
            {t.backToHome}
          </a>
        </div>
      </aside>

      {/* 2. المحتوى الرئيسي */}
      <div className="flex-1 md:mr-64 md:ml-0 p-4 md:p-8 space-y-8 overflow-x-hidden">
        
        <header className="flex flex-wrap items-center justify-between bg-neutral-900 border border-neutral-800 rounded-2xl p-4 gap-4 shadow-xl">
          
          <div className="flex md:hidden items-center gap-2 w-full pb-2 border-b border-neutral-800">
            <button
              onClick={() => setActiveTab('menu')}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold ${
                activeTab === 'menu' ? 'bg-amber-500 text-neutral-950' : 'bg-neutral-950 text-gray-300'
              }`}
            >
              {t.navMenu}
            </button>
            <button
              onClick={() => setActiveTab('orders')}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold ${
                activeTab === 'orders' ? 'bg-amber-500 text-neutral-950' : 'bg-neutral-950 text-gray-300'
              }`}
            >
              {t.navOrders}
            </button>
          </div>

          <div className="flex items-center gap-2">
            <span className="text-xs text-gray-400 font-bold">🌐</span>
            <button
              onClick={() => setLang('ar')}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
                lang === 'ar' ? 'bg-amber-500 text-neutral-950' : 'bg-neutral-950 border border-neutral-800 text-gray-300'
              }`}
            >
              🇸🇩/🇸🇦 العربية
            </button>
            <button
              onClick={() => setLang('am')}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
                lang === 'am' ? 'bg-amber-500 text-neutral-950' : 'bg-neutral-950 border border-neutral-800 text-gray-300'
              }`}
            >
              🇪🇹 አማርኛ
            </button>
            <button
              onClick={() => setLang('en')}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
                lang === 'en' ? 'bg-amber-500 text-neutral-950' : 'bg-neutral-950 border border-neutral-800 text-gray-300'
              }`}
            >
              🇬🇧 English
            </button>
          </div>

          <div className="flex items-center gap-3">
            <span className="text-xs text-gray-400">{t.audioAlertTitle}</span>
            <button
              onClick={enableAudio}
              className={`px-4 py-1.5 rounded-xl text-xs font-bold transition-all ${
                soundAllowed
                  ? 'bg-emerald-950 text-emerald-400 border border-emerald-500/40'
                  : 'bg-amber-500 hover:bg-amber-400 text-neutral-950 animate-pulse'
              }`}
            >
              {soundAllowed ? t.soundEnabled : t.enableSound}
            </button>
          </div>
        </header>

        {activeTab === 'menu' ? (
          <div className="space-y-8 animate-fadeIn">
            
            <div className="bg-neutral-900 border border-neutral-800 rounded-2xl p-6 shadow-2xl flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
              <div>
                <h1 className="text-xl font-bold text-amber-400">{t.navMenu}</h1>
                <p className="text-xs text-gray-400 mt-1">
                  {t.totalDishes} <span className="font-bold text-amber-400 font-mono">{dishes.length}</span> {t.dish}
                </p>
              </div>

              <button
                type="button"
                onClick={handleUploadAllDishes}
                disabled={uploadingAll}
                className="bg-amber-500/10 hover:bg-amber-500/20 text-amber-400 border border-amber-500/30 font-bold px-4 py-2.5 rounded-xl text-xs transition-all whitespace-nowrap"
              >
                {uploadingAll ? '...' : t.reuploadMenu}
              </button>
            </div>

            <div className="bg-neutral-900 border border-neutral-800 rounded-2xl p-6 shadow-2xl space-y-6">
              <div className="flex items-center justify-between border-b border-neutral-800 pb-4">
                <h2 className="text-lg font-bold text-slate-100">
                  {editingId ? t.editTitle : t.addTitle}
                </h2>
                {editingId && (
                  <button onClick={resetForm} className="text-xs text-rose-400 hover:underline">
                    {t.cancelEdit}
                  </button>
                )}
              </div>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs text-gray-400 mb-1">{t.nameAr}</label>
                    <input
                      type="text"
                      required
                      value={dishForm.nameAr}
                      onChange={(e) => setDishForm({ ...dishForm, nameAr: e.target.value })}
                      className="w-full bg-neutral-950 border border-neutral-800 rounded-xl px-4 py-2.5 text-sm text-slate-100 focus:outline-none focus:border-amber-400"
                    />
                  </div>

                  <div>
                    <label className="block text-xs text-gray-400 mb-1">{t.nameEn}</label>
                    <input
                      type="text"
                      required
                      value={dishForm.nameEn}
                      onChange={(e) => setDishForm({ ...dishForm, nameEn: e.target.value })}
                      className="w-full bg-neutral-950 border border-neutral-800 rounded-xl px-4 py-2.5 text-sm text-slate-100 focus:outline-none focus:border-amber-400"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-xs text-gray-400 mb-1">{t.price}</label>
                    <input
                      type="number"
                      required
                      value={dishForm.price}
                      onChange={(e) => setDishForm({ ...dishForm, price: e.target.value })}
                      className="w-full bg-neutral-950 border border-neutral-800 rounded-xl px-4 py-2.5 text-sm text-slate-100 focus:outline-none focus:border-amber-400"
                    />
                  </div>

                  <div>
                    <label className="block text-xs text-gray-400 mb-1">{t.category}</label>
                    <select
                      value={dishForm.category}
                      onChange={(e) => setDishForm({ ...dishForm, category: e.target.value })}
                      className="w-full bg-neutral-950 border border-neutral-800 rounded-xl px-4 py-2.5 text-sm text-gray-200 focus:outline-none focus:border-amber-400"
                    >
                      <option value="sudanese">{t.sudaneseCat}</option>
                      <option value="ethiopian">{t.ethiopianCat}</option>
                      <option value="international">{t.internationalCat}</option>
                      <option value="drinks">{t.drinksCat}</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs text-gray-400 mb-1">{t.imageUrl}</label>
                    <input
                      type="url"
                      value={dishForm.image}
                      onChange={(e) => setDishForm({ ...dishForm, image: e.target.value })}
                      className="w-full bg-neutral-950 border border-neutral-800 rounded-xl px-4 py-2.5 text-sm text-slate-100 focus:outline-none focus:border-amber-400"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs text-gray-400 mb-1">{t.description}</label>
                  <textarea
                    rows="2"
                    value={dishForm.description}
                    onChange={(e) => setDishForm({ ...dishForm, description: e.target.value })}
                    className="w-full bg-neutral-950 border border-neutral-800 rounded-xl px-4 py-2.5 text-sm text-slate-100 focus:outline-none focus:border-amber-400"
                  />
                </div>

                <button
                  type="submit"
                  disabled={saving}
                  className="w-full bg-amber-500 hover:bg-amber-400 disabled:bg-gray-600 text-neutral-950 font-bold py-3 rounded-xl transition-all shadow-lg text-sm"
                >
                  {saving ? t.saving : editingId ? t.update : t.save}
                </button>
              </form>
            </div>

            <div className="bg-neutral-900 border border-neutral-800 rounded-2xl p-6 shadow-2xl space-y-6">
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b border-neutral-800 pb-4">
                <h2 className="text-lg font-bold text-slate-100">{t.registeredDishes}</h2>

                <div className="flex flex-wrap gap-2 w-full sm:w-auto">
                  <input
                    type="text"
                    placeholder={t.searchPlaceholder}
                    value={adminSearch}
                    onChange={(e) => setAdminSearch(e.target.value)}
                    className="bg-neutral-950 border border-neutral-800 text-xs text-slate-100 rounded-xl px-3 py-2 focus:outline-none focus:border-amber-400"
                  />
                  <select
                    value={adminCategory}
                    onChange={(e) => setAdminCategory(e.target.value)}
                    className="bg-neutral-950 border border-neutral-800 text-xs text-gray-300 rounded-xl px-3 py-2 focus:outline-none focus:border-amber-400"
                  >
                    <option value="all">{t.allCategories}</option>
                    <option value="sudanese">{t.sudaneseCat}</option>
                    <option value="ethiopian">{t.ethiopianCat}</option>
                    <option value="international">{t.internationalCat}</option>
                    <option value="drinks">{t.drinksCat}</option>
                  </select>
                </div>
              </div>

              {loadingDishes ? (
                <div className="text-center py-12 text-gray-500 text-sm">...</div>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full text-right text-xs text-gray-300">
                    <thead className="bg-neutral-950 text-gray-400 font-semibold border-b border-neutral-800">
                      <tr>
                        <th className="p-3">{t.thAr}</th>
                        <th className="p-3">{t.thEn}</th>
                        <th className="p-3">{t.thPrice}</th>
                        <th className="p-3">{t.thCategory}</th>
                        <th className="p-3 text-center">{t.thStatus}</th>
                        <th className="p-3 text-center">{t.thActions}</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-neutral-800/60">
                      {filteredDishes.map((dish) => (
                        <tr key={dish.id} className="hover:bg-neutral-950/50 transition-colors">
                          <td className="p-3 font-bold text-slate-100">{dish.nameAr}</td>
                          <td className="p-3 text-gray-400 font-serif">{dish.nameEn}</td>
                          <td className="p-3 font-mono text-amber-400 font-bold">{dish.price} QAR</td>
                          <td className="p-3 text-gray-400">{dish.category}</td>
                          <td className="p-3 text-center">
                            <button
                              onClick={() => toggleAvailability(dish)}
                              className={`px-2.5 py-1 rounded-full text-[10px] font-bold transition-all ${
                                dish.isAvailable
                                  ? 'bg-emerald-950 text-emerald-400 border border-emerald-500/30'
                                  : 'bg-rose-950 text-rose-400 border border-rose-500/30'
                              }`}
                            >
                              {dish.isAvailable ? t.available : t.unavailable}
                            </button>
                          </td>
                          <td className="p-3 text-center space-x-2 space-x-reverse">
                            <button
                              onClick={() => handleEdit(dish)}
                              className="bg-amber-500/10 text-amber-400 hover:bg-amber-500 hover:text-neutral-950 font-bold px-3 py-1.5 rounded-lg transition-all"
                            >
                              {t.editBtn}
                            </button>
                            <button
                              onClick={() => handleDelete(dish.id, dish.nameAr)}
                              className="bg-rose-500/10 text-rose-400 hover:bg-rose-500 hover:text-white font-bold px-3 py-1.5 rounded-lg transition-all"
                            >
                              {t.deleteBtn}
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>

          </div>
        ) : (
          /* --- قسم الطلبات مع عرض نوع الطلب (مَحلي / سفري) --- */
          <div className="space-y-8 animate-fadeIn">
            <div className="bg-neutral-900 border border-neutral-800 rounded-2xl p-6 shadow-2xl flex items-center justify-between">
              <div>
                <h1 className="text-xl font-bold text-amber-400">{t.ordersTitle}</h1>
                <p className="text-xs text-gray-400 mt-1">متابعة طلبات الطاولات والسفري لحظة بلحظة</p>
              </div>
              <span className="bg-amber-500/10 text-amber-400 border border-amber-500/30 px-3 py-1 rounded-xl text-xs font-mono font-bold">
                {orders.length} طلبات
              </span>
            </div>

            <div className="bg-neutral-900 border border-neutral-800 rounded-2xl overflow-hidden shadow-2xl">
              {orders.length === 0 ? (
                <div className="text-center py-20 text-gray-500 text-sm">
                  {t.noOrders}
                </div>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full text-right text-xs text-gray-300">
                    <thead className="bg-neutral-950 text-gray-400 font-semibold border-b border-neutral-800">
                      <tr>
                        <th className="p-4">{t.tableNo}</th>
                        <th className="p-4">{t.orderItems}</th>
                        <th className="p-4">{t.orderNotes}</th>
                        <th className="p-4 text-center">{t.orderStatus}</th>
                        <th className="p-4 text-center">الإجراء</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-neutral-800/60">
                      {orders.map((order) => {
                        const isTakeaway = order.orderType === 'takeaway' || order.isTakeaway;
                        return (
                          <tr key={order.id} className="hover:bg-neutral-950/50 transition-colors">
                            <td className="p-4 font-bold">
                              <div className="text-lg text-amber-400 font-mono">
                                #{order.tableNumber || (isTakeaway ? '---' : '1')}
                              </div>
                              <span className={`inline-block mt-1 px-2 py-0.5 rounded text-[10px] font-bold ${
                                isTakeaway ? 'bg-purple-950 text-purple-300 border border-purple-500/30' : 'bg-blue-950 text-blue-300 border border-blue-500/30'
                              }`}>
                                {isTakeaway ? t.takeaway : t.dineIn}
                              </span>
                            </td>
                            <td className="p-4 text-slate-200">
                              {order.items?.map((i, idx) => (
                                <div key={idx} className="py-0.5">
                                  • {i.nameAr} / {i.nameEn} <span className="text-amber-400 font-mono">× {i.quantity}</span>
                                </div>
                              ))}
                            </td>
                            <td className="p-4 space-y-1">
                              <span className={`inline-block px-2.5 py-0.5 rounded text-[10px] font-bold ${
                                isTakeaway ? 'bg-purple-950/60 text-purple-300 border border-purple-500/30' : 'bg-blue-950/60 text-blue-300 border border-blue-500/30'
                              }`}>
                                النوع: {isTakeaway ? 'سفري 🛍️' : 'مَحلي 🍽️'}
                              </span>
                              {order.note ? (
                                <span className="bg-rose-950/40 text-rose-300 border border-rose-500/30 px-2.5 py-1 rounded-lg text-xs italic block mt-1">
                                  ملاحظة: {order.note}
                                </span>
                              ) : (
                                <span className="text-gray-500 italic block">لا توجد ملاحظات إضافية</span>
                              )}
                            </td>
                            <td className="p-4 text-center">
                              <span className={`px-3 py-1 rounded-full text-[11px] font-bold 
                                ${!order.status || order.status === 'pending' ? 'bg-yellow-950 text-yellow-400 border border-yellow-500/30' : 
                                  order.status === 'preparing' ? 'bg-blue-950 text-blue-400 border border-blue-500/30' : 
                                  'bg-emerald-950 text-emerald-400 border border-emerald-500/30'}`}>
                                {!order.status || order.status === 'pending' ? t.statusPending : 
                                  order.status === 'preparing' ? t.statusPreparing : t.statusServed}
                              </span>
                            </td>
                            <td className="p-4 text-center">
                              <select
                                value={order.status || 'pending'}
                                onChange={(e) => updateOrderStatus(order.id, e.target.value)}
                                className="bg-neutral-950 text-white p-2 rounded-xl border border-neutral-800 text-xs focus:ring-1 focus:ring-amber-500 outline-none"
                              >
                                <option value="pending">جديد 🚨</option>
                                <option value="preparing">قيد التحضير 👨‍🍳</option>
                                <option value="served">تم التقديم ✅</option>
                              </select>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </div>
        )}

      </div>
    </div>
  );
}