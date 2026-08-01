// layouts/MainLayout.jsx

import { Outlet } from "react-router-dom";
import Navbar from "../components/Navbar";

export default function MainLayout() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />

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
