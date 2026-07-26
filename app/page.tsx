import Link from 'next/link';

export default function Home() {
  return (
    <main className="min-h-screen bg-black text-white font-sans">
      {/* شريط التنقل */}
      <nav className="flex justify-between items-center p-6 border-b border-yellow-600/30">
        <h1 className="text-2xl font-bold tracking-widest text-yellow-500">
          GOLDHOST
        </h1>
        <div className="space-x-4">
          <Link href="/dashboard" className="text-gray-300 hover:text-white transition">
            لوحة التحكم
          </Link>
          <Link href="/login" className="bg-yellow-600 hover:bg-yellow-500 text-black px-6 py-2 rounded-md font-semibold transition">
            تسجيل الدخول
          </Link>
        </div>
      </nav>

      {/* القسم الرئيسي (Hero Section) */}
      <section className="flex flex-col items-center justify-center text-center mt-32 px-4">
        <h2 className="text-5xl md:text-7xl font-extrabold bg-gradient-to-r from-yellow-400 via-yellow-200 to-yellow-600 text-transparent bg-clip-text mb-6">
          Premium AI API Hub
        </h2>
        <p className="text-lg text-gray-400 max-w-2xl mb-10">
          أقوى نماذج الذكاء الاصطناعي في مكان واحد. ادفع بسهولة، احصل على الكريدت فوراً، وابدأ في بناء تطبيقاتك المستقبلية.
        </p>
        <Link href="/dashboard" className="border-2 border-yellow-500 text-yellow-500 hover:bg-yellow-500 hover:text-black px-8 py-3 rounded-full text-lg font-bold transition-all shadow-[0_0_15px_rgba(234,179,8,0.3)]">
          ابدأ الآن - 1000 كريدت بـ 7$
        </Link>
      </section>
    </main>
  );
}
