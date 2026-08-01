// layouts/MainLayout.jsx

import { NavLink, Outlet } from "react-router-dom";

export default function MainLayout() {
  return (
    <div>
      <header>
        <nav>
          <NavLink to="/">الرئيسية</NavLink>
          {" | "}

          <NavLink to="/about">من نحن</NavLink>
          {" | "}

          <NavLink to="/services">الخدمات</NavLink>
          {" | "}

          <NavLink to="/contact">تواصل معنا</NavLink>
        </nav>
      </header>

      <main>
        {/* الصفحة الحالية تظهر هنا */}
        <Outlet />
      </main>

      <footer>
        <p>جميع الحقوق محفوظة</p>
      </footer>
    </div>
  );
}