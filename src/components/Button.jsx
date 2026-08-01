// components/Button.jsx
// زر UI بسيط قابل لإعادة الاستخدام عبر المشروع (Tailwind).
// variant: "primary" | "ghost" — و loading/disabled مدعومة.

const variants = {
  primary:
    "bg-violet-600 text-white hover:bg-violet-700 disabled:bg-violet-300",
  ghost:
    "bg-transparent text-gray-600 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-white/10",
  danger: "bg-red-600 text-white hover:bg-red-700 disabled:bg-red-300",
};

export default function Button({
  variant = "primary",
  loading = false,
  disabled = false,
  className = "",
  children,
  ...props
}) {
  return (
    <button
      disabled={disabled || loading}
      className={`rounded-md px-4 py-2 text-sm font-medium transition-colors disabled:cursor-not-allowed ${variants[variant]} ${className}`}
      {...props}
    >
      {loading ? "..." : children}
    </button>
  );
}
