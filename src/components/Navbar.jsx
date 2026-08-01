// components/Navbar.jsx
// شريط التنقّل — مكوّن مستقل قابل لإعادة الاستخدام.
// يعرض روابط الصفحات + حالة تسجيل الدخول (اسم المستخدم وزر خروج).

import { NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";
import Button from "./Button";

// كلاس موحّد لكل رابط، مع تمييز الرابط النشط
const linkClass = ({ isActive }) =>
  [
    "px-3 py-2 rounded-md text-sm font-medium transition-colors",
    isActive
      ? "bg-violet-100 text-violet-700 dark:bg-violet-500/20 dark:text-violet-300"
      : "text-gray-600 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-white/10",
  ].join(" ");

export default function Navbar() {
  const { user, isLoggedIn, logout } = useAuth();
  const navigate = useNavigate();

  function handleLogout() {
    logout();
    navigate("/");
  }

  return (
    <header className="border-b border-gray-200 dark:border-gray-700">
      <nav className="flex flex-wrap items-center justify-center gap-2 py-4">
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

        {/* حالة تسجيل الدخول */}
        {isLoggedIn ? (
          <span className="flex items-center gap-2 ps-2">
            <span className="text-sm text-gray-600 dark:text-gray-300">
              مرحبًا {user.firstName}
            </span>
            <Button variant="ghost" onClick={handleLogout}>
              خروج
            </Button>
          </span>
        ) : (
          <NavLink to="/login" className={linkClass}>
            تسجيل الدخول
          </NavLink>
        )}
      </nav>
    </header>
  );
}
