// util/storage.js
// دوال مساعدة نقية للتعامل مع localStorage — مستقلة تمامًا عن React.
// نخزّن جلسة المستخدم (بياناته + التوكن) كـ JSON تحت مفتاح واحد.

const AUTH_KEY = "auth_user";

// حفظ جلسة المستخدم
export function saveAuth(user) {
  localStorage.setItem(AUTH_KEY, JSON.stringify(user));
}

// قراءة الجلسة المحفوظة (أو null لو ما فيه جلسة أو البيانات تالفة)
export function loadAuth() {
  try {
    const raw = localStorage.getItem(AUTH_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

// مسح الجلسة (تسجيل خروج)
export function clearAuth() {
  localStorage.removeItem(AUTH_KEY);
}
