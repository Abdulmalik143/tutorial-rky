// context/AuthContext.jsx
// الحالة العامة للمصادقة: نشارك بيانات المستخدم ودوال الدخول/الخروج
// مع كل المكوّنات دون تمريرها يدويًا (prop-drilling).

import { createContext, useEffect, useState } from "react";
import { login as loginRequest } from "../api/authApi";
import { saveAuth, loadAuth, clearAuth } from "../util/storage";

// نصدّر الـ context عشان الهوك useAuth يستهلكه
export const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // عند التحميل: نقرأ الجلسة المحفوظة عشان تبقى بعد تحديث الصفحة
  useEffect(() => {
    setUser(loadAuth());
  }, []);

  // تسجيل الدخول عبر DummyJSON (https://dummyjson.com/docs/auth)
  async function login(username, password) {
    setLoading(true);
    setError(null);
    try {
      const data = await loginRequest(username, password);
      setUser(data); // data فيه: firstName, image, accessToken ...
      saveAuth(data);
      return data;
    } catch (err) {
      const message =
        err.response?.data?.message || "فشل تسجيل الدخول. تأكد من البيانات.";
      setError(message);
      throw new Error(message);
    } finally {
      setLoading(false);
    }
  }

  // تسجيل الخروج: نمسح الحالة والجلسة المحفوظة
  function logout() {
    setUser(null);
    clearAuth();
  }

  const value = { user, loading, error, login, logout };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
