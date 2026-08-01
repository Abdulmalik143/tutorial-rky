// pages/Login.jsx
// صفحة تسجيل الدخول — تستخدم هوك useAuth للاتصال بـ DummyJSON.
// بيانات تجريبية: emilys / emilyspass

import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";
import Button from "../components/Button";

export default function Login() {
  const { login, loading, error } = useAuth();
  const navigate = useNavigate();

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  async function handleSubmit(e) {
    e.preventDefault();
    try {
      await login(username, password);
      navigate("/services"); // نجاح → ننتقل للمسار المحمي
    } catch {
      // الخطأ يُعرض من حالة error في الهوك
    }
  }

  return (
    <section className="mx-auto max-w-sm space-y-6 py-6">
      <h1>تسجيل الدخول</h1>

      <form onSubmit={handleSubmit} className="space-y-4 text-right">
        <div className="space-y-1">
          <label className="block text-sm text-gray-600 dark:text-gray-300">
            اسم المستخدم
          </label>
          <input
            type="text"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            required
            className="w-full rounded-md border border-gray-300 px-3 py-2 outline-none focus:border-violet-500 dark:border-gray-600 dark:bg-transparent"
          />
        </div>

        <div className="space-y-1">
          <label className="block text-sm text-gray-600 dark:text-gray-300">
            كلمة المرور
          </label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            className="w-full rounded-md border border-gray-300 px-3 py-2 outline-none focus:border-violet-500 dark:border-gray-600 dark:bg-transparent"
          />
        </div>

        {error && <p className="text-sm text-red-500">{error}</p>}

        <Button type="submit" loading={loading} className="w-full">
          دخول
        </Button>
      </form>

      <p className="text-xs text-gray-400">
        جرّب: <code>emilys</code> / <code>emilyspass</code>
      </p>
    </section>
  );
}
