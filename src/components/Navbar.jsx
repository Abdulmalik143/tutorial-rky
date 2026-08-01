// components/Navbar.jsx
// شريط التنقّل — الروابط في النص، وحساب المستخدم في اليسار.
// الضغط على المستخدم يفتح قائمة فيها اسمه وزر تسجيل الخروج (بالأحمر).

import { useState } from "react";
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
  const [open, setOpen] = useState(false);

  function handleLogout() {
    setOpen(false);
    logout();
    navigate("/");
  }

  return (
    <header className="border-b border-gray-200 dark:border-gray-700">
      <nav className="relative flex items-center justify-center gap-2 py-4">
        {/* الروابط في المنتصف */}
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

        {/* حساب المستخدم في اليسار */}
        <div className="absolute left-4 top-1/2 -translate-y-1/2">
          {isLoggedIn ? (
            <div className="relative">
              {/* زر الأفاتار: الضغط عليه يفتح/يغلق القائمة */}
              <button
                onClick={() => setOpen((v) => !v)}
                className="flex h-9 w-9 items-center justify-center overflow-hidden rounded-full border border-gray-300 hover:ring-2 hover:ring-violet-300 dark:border-gray-600"
              >
                <img
                  src={user.image}
                  alt={user.firstName}
                  className="h-full w-full object-cover"
                />
              </button>

              {open && (
                <>
                  {/* طبقة شفافة لإغلاق القائمة عند الضغط خارجها */}
                  <button
                    aria-hidden
                    onClick={() => setOpen(false)}
                    className="fixed inset-0 z-10 cursor-default"
                  />

                  {/* القائمة المنسدلة */}
                  <div className="absolute left-0 top-full z-20 mt-2 w-48 rounded-md border border-gray-200 bg-white p-3 text-right shadow-lg dark:border-gray-700 dark:bg-gray-800">
                    <p className="mb-3 text-sm text-gray-700 dark:text-gray-200">
                      مرحبًا {user.firstName}
                    </p>
                    <Button
                      variant="danger"
                      onClick={handleLogout}
                      className="w-full"
                    >
                      تسجيل الخروج
                    </Button>
                  </div>
                </>
              )}
            </div>
          ) : (
            <NavLink to="/login" className={linkClass}>
              تسجيل الدخول
            </NavLink>
          )}
        </div>
      </nav>
    </header>
  );
}
