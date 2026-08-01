# install-lib

<div dir="rtl">

##  نظرة عامة

مشروع ويب تعليمي مبني بـ:

- **Vite** — أداة بناء وتطوير سريعة
- **React 19** — مكتبة بناء الواجهات
- **React Router 7** — التنقّل بين الصفحات (routing)
- **Tailwind CSS v4** — تنسيق الواجهة عبر كلاسات جاهزة (utility classes)

### أوامر التشغيل

```bash
npm install      # تثبيت الحزم
npm run dev      # تشغيل بيئة التطوير (http://localhost:5173)
npm run build    # بناء نسخة الإنتاج
npm run preview  # معاينة نسخة الإنتاج
npm run lint     # فحص الكود عبر oxlint
```

### شجرة المجلدات

```
install-lib/
├── index.html            # نقطة الدخول لـ HTML (عربي RTL)
├── vite.config.js        # إعداد Vite + إضافة Tailwind
├── public/               # ملفات ثابتة تُقدَّم كما هي
└── src/
    ├── main.jsx          # نقطة انطلاق React
    ├── App.jsx           # تعريف المسارات (Routes)
    ├── api/              # كل عمليات الشبكة (API) في مكان واحد
    ├── assets/           # الصور والأيقونات
    ├── components/       # عناصر UI قابلة لإعادة الاستخدام
    ├── context/          # الحالة العامة (Context API)
    ├── hooks/            # دوال React مخصّصة (custom hooks)
    ├── layouts/          # الهيكل المشترك (Header / Nav / Footer)
    ├── pages/            # صفحات الموقع (كل مسار = صفحة)
    ├── routes/           # عزل تعريفات المسارات عند التوسّع
    ├── styles/           # الأنماط العامة و design tokens
    └── util/             # دوال مساعدة عامة (helpers)
```

### ليه اخترنا هذا الاستركشر؟

الفكرة الأساسية هي **فصل المسؤوليات** (Separation of Concerns) و**قابلية التوسّع** — كل نوع من الكود له مكان واضح ومعروف، فيسهل إيجاده وتعديله وإضافة غيره دون فوضى مع كبر المشروع.

| المجلد | المسؤولية | ليه منفصل؟ |
|--------|-----------|-------------|
| `api/` | كل عمليات الشبكة (client + دوال الطلبات) | نجمع طلبات الـ API في مكان واحد، سهل تعديلها أو تبديل الخادم دون لمس الواجهة |
| `pages/` | كل صفحة route مستقلة | تلاقي أي صفحة بسرعة، وتضيف صفحة جديدة بسهولة |
| `layouts/` | الهيكل المشترك (نافبار/فوتر) | نكتبه مرة واحدة بدل تكراره في كل صفحة |
| `components/` | عناصر UI صغيرة قابلة لإعادة الاستخدام | نستعملها عبر أكثر من صفحة بدون تكرار الكود |
| `hooks/` | منطق React قابل لإعادة الاستخدام | نفصل المنطق عن الواجهة ونشاركه بين المكوّنات |
| `context/` | الحالة العامة عبر Context API | نشارك البيانات دون تمريرها يدويًا عبر كل مستوى |
| `util/` | دوال مساعدة عامة (بدون UI) | منطق نقي قابل للاختبار ومستقل عن React |
| `routes/` | تعريفات المسارات | نعزلها لو كبرت وصارت معقّدة |
| `styles/` | الأنماط العامة و design tokens | مصدر واحد مركزي للألوان والخطوط |
| `assets/` | الصور والأيقونات | كل الوسائط في مكان واحد |

> **ملاحظة:** بعض المجلدات (`components`, `context`, `hooks`, `routes`, `util`) فاضية حاليًا **بشكل مقصود** — هي هيكل جاهز (scaffold) عشان المشروع ينظّم نفسه من البداية، فما نحتاج نعيد ترتيب الملفات لاحقًا لمّا يكبر.

### ملاحظة عن Tailwind v4

هذا المشروع يستخدم **Tailwind CSS v4** — لا يوجد ملف `tailwind.config.js` أو `postcss.config.js`. الإعداد صار داخل الـ CSS نفسه عبر `@import "tailwindcss";` (في `src/styles/`) مع إضافة `@tailwindcss/vite` في `vite.config.js`.

</div>

---

## 🇬🇧 Overview

An educational web project built with:

- **Vite** — fast build & dev tooling
- **React 19** — UI library
- **React Router 7** — client-side routing
- **Tailwind CSS v4** — utility-first styling

### Scripts

```bash
npm install      # install dependencies
npm run dev      # start dev server (http://localhost:5173)
npm run build    # production build
npm run preview  # preview the production build
npm run lint     # lint with oxlint
```

### Folder structure

```
src/
├── main.jsx      # React entry point
├── App.jsx       # route definitions
├── api/          # all network (API) operations in one place
├── assets/       # images & icons
├── components/   # reusable UI pieces
├── context/      # global state (Context API)
├── hooks/        # custom React hooks
├── layouts/      # shared shell (Header / Nav / Footer)
├── pages/        # one component per route
├── routes/       # isolated route configs (as the app grows)
├── styles/       # global styles & design tokens
└── util/         # generic helper functions
```

### Why this structure?

The guiding principles are **separation of concerns** and **scalability**: every kind of code has one obvious home, so it stays easy to find, change, and extend as the project grows.

- **`api/`** — all network calls (the axios client + request functions) in one layer, so the API is easy to change or swap servers without touching the UI.
- **`pages/`** — each route is a self-contained page; easy to locate and add new ones.
- **`layouts/`** — the shared shell (nav/footer) lives in one place instead of being repeated on every page.
- **`components/`** — small, reusable UI elements shared across pages.
- **`hooks/`** — reusable React logic, kept separate from the UI.
- **`context/`** — global state via the Context API, without prop-drilling.
- **`util/`** — pure, framework-agnostic helper functions (easy to test).
- **`routes/`** — isolated route definitions, ready for when routing grows complex.
- **`styles/`** — a single central source for colors, fonts, and design tokens.
- **`assets/`** — all media in one place.

> Some folders (`components`, `context`, `hooks`, `routes`, `util`) are intentionally empty for now — they're scaffolding so the project stays organized from day one and doesn't need restructuring later.

### Tailwind v4 note

This project uses **Tailwind CSS v4** — there is no `tailwind.config.js` or `postcss.config.js`. Configuration lives in CSS via `@import "tailwindcss";` (in `src/styles/`) plus the `@tailwindcss/vite` plugin in `vite.config.js`.
