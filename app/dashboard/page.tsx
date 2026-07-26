"use client";
import { useState } from 'react';

export default function Dashboard() {
  const [loading, setLoading] = useState(false);

  const handlePayment = async () => {
    setLoading(true);
    // استدعاء ملف الـ API الخاص بنا لإنشاء الفاتورة
    const response = await fetch('/api/checkout', {
      method: 'POST',
    });
    
    const data = await response.json();
    if (data.url) {
      // توجيه العميل لواجهة الدفع الآمنة
      window.location.href = data.url; 
    } else {
      alert("حدث خطأ في إنشاء الفاتورة");
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-neutral-900 text-white p-10">
      <h2 className="text-3xl font-bold text-yellow-500 mb-6">لوحة التحكم</h2>
      
      <div className="bg-black border border-yellow-600/50 rounded-xl p-8 max-w-md">
        <p className="text-gray-400 text-sm">الرصيد الحالي</p>
        <h3 className="text-4xl font-bold mt-2 mb-8">0 <span className="text-lg text-yellow-500">Credits</span></h3>
        
        <div className="border-t border-gray-800 pt-6">
          <h4 className="text-lg font-semibold mb-2">الباقة الفاخرة</h4>
          <p className="text-gray-400 mb-6">احصل على 1000 كريدت مقابل 7 دولار فقط.</p>
          
          <button 
            onClick={handlePayment}
            disabled={loading}
            className="w-full bg-gradient-to-r from-yellow-600 to-yellow-500 text-black font-bold py-3 rounded-lg hover:opacity-90 transition disabled:opacity-50"
          >
            {loading ? "جاري التجهيز..." : "شراء الآن بالفيزا"}
          </button>
        </div>
      </div>
    </div>
  );
}
