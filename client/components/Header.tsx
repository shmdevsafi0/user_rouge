export default function Header() {
  return (
    <header
      className="bg-gradient-to-l from-green-700 to-green-500 text-white px-4 py-4 sticky top-0 z-40 shadow-lg"
      dir="rtl"
    >
      <div className="max-w-4xl mx-auto flex items-center justify-center">
        <div className="flex items-center gap-3 text-center">
          <img
            src="https://cdn.builder.io/api/v1/image/assets%2F28af4110aa814f0e9c3a7b5a2ad2c53f%2Ff4f16b2adf394749bbecde642405bc20?format=webp&width=800&height=1200"
            alt="شعار الكشفية الحسنية المغربية"
            className="h-12 w-auto flex-shrink-0 rounded bg-white p-1"
          />
          <img
            src="https://cdn.builder.io/api/v1/image/assets%2F28af4110aa814f0e9c3a7b5a2ad2c53f%2F6799c560022143818ba2af8991d754a9?format=webp&width=800&height=1200"
            alt="شعار الكشافة المرشدات"
            className="w-12 h-12 flex-shrink-0 rounded bg-white p-1"
          />
          <div className="text-right">
            <h1 className="text-lg md:text-xl font-bold text-white">
              الكشفية الحسنية المغربية
            </h1>
            <p className="text-xs md:text-sm text-green-100">بوابة الأعضاء</p>
          </div>
        </div>
      </div>
    </header>
  );
}
