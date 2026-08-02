// components/MessageBox.jsx
// مكوّن عرض بسيط — يستقبل النص عبر prop اسمه message ويعرضه على الشاشة.

export default function MessageBox({ message }) {
  // قبل ما يكتب المستخدم ويضغط، ما نعرض شيء
  if (!message) return null;

  return (
    <p className="rounded-md border border-gray-300 p-3 text-gray-700 dark:border-gray-600 dark:text-gray-200">
      رسالتك: {message}
    </p>
  );
}
