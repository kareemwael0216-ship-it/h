import { NextResponse } from 'next/server';

export async function POST() {
  try {
    // 1. هنا نقوم بالاتصال بـ API بوابة الدفع (مثال: Sellix)
    const sellixResponse = await fetch('https://dev.sellix.io/v1/payments', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${process.env.SELLIX_API_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        title: "1000 AI Credits - GoldHost",
        value: 7.00,
        currency: "USD",
        gateway: "STRIPE", // أو بوابة تدعم البطاقات
        email: "customer@example.com", // هنا نمرر إيميل العميل المسجل بالموقع
        return_url: "https://goldhost.store/dashboard?success=true",
      }),
    });

    const paymentData = await sellixResponse.json();

    // 2. إرجاع رابط الدفع للعميل
    if (paymentData.data && paymentData.data.url) {
      return NextResponse.json({ url: paymentData.data.url });
    }

    throw new Error('Failed to create invoice');

  } catch (error) {
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}
