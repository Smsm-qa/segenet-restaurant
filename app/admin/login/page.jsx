'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function AdminLogin() {
  const [passcode, setPasscode] = useState('');
  const [error, setError] = useState(false);
  const router = useRouter();

  const handleLogin = (e) => {
    e.preventDefault();
    // يمكنك تغيير كلمة المرور هنا (مثلاً: 55590385)
    if (passcode === '0900403835' || passcode === 'admin123') {
      localStorage.setItem('isAdminAuthenticated', 'true');
      router.push('/admin');
    } else {
      setError(true);
    }
  };

  return (
    <div className="min-h-screen bg-neutral-950 text-slate-100 flex items-center justify-center p-4">
      <div className="bg-neutral-900 border border-neutral-800 rounded-2xl p-8 max-w-md w-full shadow-2xl space-y-6">
        <div className="text-center space-y-2">
          <h1 className="text-2xl font-bold text-amber-400">🔒 دخول لوحة التحكم</h1>
          <p className="text-xs text-gray-400">أدخل كلمة المرور للوصول لإدارة المطعم والطلبات</p>
        </div>

        <form onSubmit={handleLogin} className="space-y-4">
          <div>
            <input
              type="password"
              placeholder="كلمة المرور..."
              value={passcode}
              onChange={(e) => {
                setPasscode(e.target.value);
                setError(false);
              }}
              className="w-full bg-neutral-950 border border-neutral-800 rounded-xl px-4 py-3 text-center text-lg tracking-widest text-slate-100 focus:outline-none focus:border-amber-400"
            />
            {error && <p className="text-xs text-rose-400 mt-2 text-center">كلمة المرور غير صحيحة!</p>}
          </div>

          <button
            type="submit"
            className="w-full bg-amber-500 hover:bg-amber-400 text-neutral-950 font-bold py-3 rounded-xl transition-all shadow-lg text-sm"
          >
            تسجيل الدخول 🔓
          </button>
        </form>
      </div>
    </div>
  );
}