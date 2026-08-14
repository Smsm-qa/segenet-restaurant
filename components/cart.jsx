'use client';

import { db } from '../lib/firebase';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';

export default function CartModal({ cartItems, totalAmount, customerDetails, onClose }) {

  const handleCheckout = async () => {
    try {
      // 1. تجهيز نص الرسالة للواتساب
      let message = `*طلب جديد من مطعم سجنت 🍽️*\n\n`;
      message += `*الاسم:* ${customerDetails?.name || 'عميل'}\n`;
      message += `*الهاتف:* ${customerDetails?.phone || 'غير محدد'}\n`;
      message += `*نوع الطلب:* ${customerDetails?.orderType || 'سفري'}\n\n`;
      message += `*الأصناف المطلوبة:*\n`;

      cartItems.forEach((item, index) => {
        message += `${index + 1}. ${item.nameAr} × ${item.quantity} = ${item.price * item.quantity} ريال\n`;
      });

      message += `\n*الإجمالي:* ${totalAmount} ريال\n`;

      // 2. حفظ الطلب في Firestore لتنبيه لوحة التحكم بالصوت والبيانات
      await addDoc(collection(db, 'orders'), {
        customerName: customerDetails?.name || 'عميل',
        customerPhone: customerDetails?.phone || '',
        orderType: customerDetails?.orderType || 'سفري',
        items: cartItems,
        totalAmount: totalAmount,
        status: 'new',
        createdAt: serverTimestamp(),
      });

      // 3. التوجيه إلى واتساب المطعم تلقائياً
      const whatsappUrl = `https://wa.me/97472153780?text=${encodeURIComponent(message)}`;
      window.open(whatsappUrl, '_blank');

    } catch (error) {
      console.error('خطأ أثناء إرسال الطلب:', error);
      alert('حدث خطأ أثناء تسجيل الطلب، يرجى المحاولة مرة أخرى.');
    }
  };

  return (
    <div className="fixed inset-0 bg-black/70 flex items-center justify-center p-4 z-50">
      <div className="bg-neutral-900 border border-neutral-800 rounded-2xl p-6 max-w-md w-full space-y-4">
        <h2 className="text-lg font-bold text-amber-400">ملخص الطلب 🛒</h2>
        
        {/* قائمة الأصناف */}
        <div className="space-y-2 max-h-60 overflow-y-auto">
          {cartItems?.map((item, idx) => (
            <div key={idx} className="flex justify-between text-sm text-gray-300">
              <span>{item.nameAr} × {item.quantity}</span>
              <span>{item.price * item.quantity} ريال</span>
            </div>
          ))}
        </div>

        <div className="border-t border-neutral-800 pt-3 flex justify-between font-bold text-slate-100">
          <span>المجموع الكلي:</span>
          <span className="text-amber-400">{totalAmount} ريال</span>
        </div>

        <button
          onClick={handleCheckout}
          className="w-full bg-emerald-600 hover:bg-emerald-500 text-white font-bold py-3 rounded-xl transition-all"
        >
          تأكيد الطلب والإرسال للواتساب 📲
        </button>
      </div>
    </div>
  )
}