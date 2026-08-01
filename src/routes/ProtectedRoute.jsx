// routes/ProtectedRoute.jsx
// يحمي المسارات: لو المستخدم غير مسجّل يعيد توجيهه لصفحة الدخول،
// وإلا يعرض الصفحة المطلوبة عبر <Outlet />.

import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";

export default function ProtectedRoute() {
  const { isLoggedIn } = useAuth();

  if (!isLoggedIn) {
    return <Navigate to="/login" replace />;
  }

  return <Outlet />;
}
