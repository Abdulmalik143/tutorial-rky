import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <div className="flex flex-col items-center justify-center space-y-6 py-20">
      <h1 className="text-6xl font-bold tracking-tight">404</h1>
      <div className="space-y-2 text-center">
        <h2 className="text-2xl font-semibold">الصفحة غير موجودة</h2>
        <p className="text-gray-500 dark:text-gray-400">
          عذرًا، لم نتمكن من العثور على الصفحة التي تبحث عنها.
        </p>
      </div>
      <Link
        to="/"
        className="inline-flex items-center gap-2 rounded-md bg-violet-600 px-4 py-2 text-white hover:bg-violet-700"
      >
        العودة إلى الرئيسية
      </Link>
    </div>
  );
}