// api/authApi.js
// عمليات الـ API الخاصة بالمصادقة (auth) في مكان واحد.
// كل دالة هنا تتعامل مع الشبكة فقط، وترجّع البيانات جاهزة للاستخدام.

import { client } from "./client";

// تسجيل الدخول عبر DummyJSON — يرجّع بيانات المستخدم + accessToken
export async function login(username, password) {
  const { data } = await client.post("/auth/login", { username, password });
  return data;
}
