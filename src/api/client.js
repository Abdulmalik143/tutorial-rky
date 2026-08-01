// api/client.js
// نسخة axios المهيّأة — العميل (client) اللي تستخدمه كل عمليات الـ API.
// API تعليمي مجاني: DummyJSON — https://dummyjson.com/docs/auth

import axios from "axios";

export const client = axios.create({
  baseURL: "https://dummyjson.com",
  headers: { "Content-Type": "application/json" },
});
