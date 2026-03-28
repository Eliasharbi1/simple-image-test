import { ThemeToggle } from '@/components/ThemeToggle'
export function HomePage() {
  return (
    <div className="min-h-screen bg-background text-foreground p-6 md:p-12 flex flex-col items-center justify-center relative overflow-hidden">
      {/* زر تغيير المظهر (ليلي/نهاري) */}
      <div className="absolute top-6 left-6">
        <ThemeToggle />
      </div>
      {/* خلفية جمالية بسيطة */}
      <div className="absolute inset-0 bg-gradient-rainbow opacity-5 dark:opacity-10 pointer-events-none" />
      <div className="max-w-4xl w-full space-y-12 relative z-10 animate-fade-in">
        {/* قسم الترحيب */}
        <div className="text-center space-y-4">
          <h1 className="text-5xl md:text-7xl font-bold text-primary tracking-tight">
            أهلاً بالعالم 👋
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            هذه صفحة اختبار بسيطة للتحقق من عمل روابط الصور المرفوعة على منصة كودي.
          </p>
        </div>
        {/* قسم عرض الصور */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* الصورة الأولى */}
          <div className="flex flex-col items-center p-6 bg-card border rounded-2xl shadow-sm hover:shadow-md transition-shadow duration-300 space-y-4">
            <div className="w-full h-64 flex items-center justify-center bg-muted/30 rounded-xl overflow-hidden">
              <img 
                src="https://codiy.io/api/uploads/img-1774685735273-7qjfhu8je/651193304c59b7174607aea4.png" 
                alt="الصورة الاختبارية الأولى" 
                className="max-w-full max-h-full object-contain hover:scale-105 transition-transform duration-500"
                loading="lazy"
              />
            </div>
            <div className="text-center">
              <h3 className="font-medium text-lg">الصورة الأولى</h3>
              <p className="text-sm text-muted-foreground mt-1" dir="ltr">.png</p>
            </div>
          </div>
          {/* الصورة الثانية */}
          <div className="flex flex-col items-center p-6 bg-card border rounded-2xl shadow-sm hover:shadow-md transition-shadow duration-300 space-y-4">
            <div className="w-full h-64 flex items-center justify-center bg-muted/30 rounded-xl overflow-hidden">
              <img 
                src="https://codiy.io/api/uploads/img-1774685735274-96ufr0xt2/%D8%AA%D8%AD%D9%82%D9%82%D9%8A%D8%A7%D8%AA-%D8%B5%D8%A8%D8%AD%D9%8A-%D9%85%D9%88%D8%B3%D9%89.jpg" 
                alt="الصورة الاختبارية الثانية" 
                className="max-w-full max-h-full object-contain hover:scale-105 transition-transform duration-500"
                loading="lazy"
              />
            </div>
            <div className="text-center">
              <h3 className="font-medium text-lg">الصورة الثانية</h3>
              <p className="text-sm text-muted-foreground mt-1" dir="ltr">.jpg</p>
            </div>
          </div>
        </div>
      </div>
      {/* تذييل منصة كودي */}
      <footer 
        className="absolute bottom-0 left-0 w-full py-4 text-center text-sm text-white/70 z-20"
        style={{ backgroundColor: '#1a0533', fontFamily: "'IBM Plex Sans Arabic', sans-serif" }}
      >
        تم صناعة هذا الموقع بواسطة{' '}
        <a 
          href="https://codiy.io" 
          target="_blank" 
          rel="noopener noreferrer"
          className="text-white hover:text-purple-300 transition-colors"
        >
          كُودي
        </a>
      </footer>
    </div>
  )
}