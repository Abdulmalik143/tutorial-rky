// layouts/MainLayout.jsx

import { NavLink, Outlet } from "react-router-dom";

// كلاس موحّد لكل رابط، مع تمييز الرابط النشط
const linkClass = ({ isActive }) =>
  [
    "px-3 py-2 rounded-md text-sm font-medium transition-colors",
    isActive
      ? "bg-violet-100 text-violet-700 dark:bg-violet-500/20 dark:text-violet-300"
      : "text-gray-600 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-white/10",
  ].join(" ");

export default function MainLayout() {
  return (
    <div className="flex min-h-screen flex-col">
      <header className="border-b border-gray-200 dark:border-gray-700">
        <nav className="flex items-center justify-center gap-2 py-4">
          <NavLink to="/" className={linkClass}>
            الرئيسية
          </NavLink>
          <NavLink to="/about" className={linkClass}>
            من نحن
          </NavLink>
          <NavLink to="/services" className={linkClass}>
            الخدمات
          </NavLink>
          <NavLink to="/contact" className={linkClass}>
            تواصل معنا
          </NavLink>
        </nav>
      </header>

      <main className="mx-auto w-full max-w-3xl flex-1 px-4 py-10">
        {/* الصفحة الحالية تظهر هنا */}
        <Outlet />
      </main>

      <footer className="border-t border-gray-200 py-6 text-sm text-gray-500 dark:border-gray-700 dark:text-gray-400">
        <p>جميع الحقوق محفوظة</p>
      </footer>
    </div>
  );
}
