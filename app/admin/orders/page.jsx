'use client';

import { useState, useEffect } from 'react';
import { db } from '../../lib/firebase';
import { collection, onSnapshot, query, orderBy, doc, updateDoc } from 'firebase/firestore';

export default function AdminDashboard() {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    const q = query(collection(db, 'orders'), orderBy('createdAt', 'desc'));
    
    const unsubscribe = onSnapshot(q, (snapshot) => {
      // 1. فحص الطلبات الجديدة لتشغيل التنبيه
      snapshot.docChanges().forEach((change) => {
        if (change.type === 'added') {
          try {
            const audio = new Audio('/notification.mp3');
            audio.play();
          } catch (e) {
            console.log("Audio play blocked:", e);
          }
        }
      });

      // 2. تحديث قائمة الطلبات في الواجهة
      setOrders(snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })));
    });

    return () => unsubscribe();
  }, []);

  const updateOrderStatus = async (orderId, newStatus) => {
    await updateDoc(doc(db, 'orders', orderId), { status: newStatus });
  };

  return (
    <div className="min-h-screen bg-black text-white p-6" dir="rtl">
      <h1 className="text-3xl font-black text-amber-500 mb-8 tracking-tight">إدارة الطلبات المباشرة</h1>

      <div className="bg-neutral-900 rounded-2xl overflow-hidden border border-neutral-800 shadow-2xl">
        <table className="w-full text-sm">
          <thead className="bg-neutral-950 text-neutral-400">
            <tr>
              <th className="p-4 text-start">الطاولة</th>
              <th className="p-4 text-start">الطلبات</th>
              <th className="p-4">الحالة</th>
              <th className="p-4">الإجراء</th>
            </tr>
          </thead>
          <tbody>
            {orders.map((order) => (
              <tr key={order.id} className="border-b border-neutral-800 hover:bg-neutral-800/50 transition-colors">
                <td className="p-4 font-bold text-lg text-amber-400">#{order.tableNumber}</td>
                <td className="p-4 text-neutral-300">{order.items?.map(i => i.name).join('، ')}</td>
                <td className="p-4 text-center">
                  <span className={`px-3 py-1 rounded-full text-xs font-bold 
                    ${order.status === 'pending' ? 'bg-yellow-900 text-yellow-400' : 
                      order.status === 'preparing' ? 'bg-blue-900 text-blue-400' : 
                      'bg-green-900 text-green-400'}`}>
                    {order.status === 'pending' ? 'جديد' : order.status === 'preparing' ? 'قيد التحضير' : 'تم التقديم'}
                  </span>
                </td>
                <td className="p-4 text-center">
                  <select 
                    value={order.status}
                    onChange={(e) => updateOrderStatus(order.id, e.target.value)}
                    className="bg-neutral-800 text-white p-2 rounded-lg border border-neutral-700 focus:ring-2 focus:ring-amber-500 outline-none"
                  >
                    <option value="pending">جديد</option>
                    <option value="preparing">قيد التحضير</option>
                    <option value="served">تم التقديم</option>
                  </select>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}