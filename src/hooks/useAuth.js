// hooks/useAuth.js
// هوك بسيط للتحقق من حالة تسجيل الدخول واستخدام دوال الدخول/الخروج.
// يفصل منطق المصادقة عن الواجهة، ونستعمله في أي مكوّن بسطر واحد.

import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";

export function useAuth() {
  const ctx = useContext(AuthContext);

  // حماية: لازم يكون المكوّن داخل <AuthProvider>
  if (ctx === null) {
    throw new Error("useAuth يجب أن يُستخدم داخل <AuthProvider>");
  }

  const { user, loading, error, login, logout } = ctx;

  return {
    user,
    isLoggedIn: Boolean(user), // التحقق من تسجيل الدخول
    loading,
    error,
    login,
    logout,
  };
}
