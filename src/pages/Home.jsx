import { useState } from 'react';
import { Button } from 'antd';
import HomeTab from '../components/HomeTab';
import ColorTool from '../components/ColorTool';
import InputAnt from '../components/InputAnt';
import MessageBox from '../components/MessageBox';

export default function Home() {
  const [text, setText] = useState('');       // القيمة أثناء الكتابة
  const [message, setMessage] = useState('');  // الرسالة المعروضة بعد الضغط

  return (
    <section className="space-y-4 py-6">
      <h1>الصفحة الرئيسية</h1>
      <p className="mx-auto max-w-prose text-lg leading-relaxed text-gray-600 dark:text-gray-300">
        مرحبًا بك في موقعنا.
      </p>

      {/* مثال عملي: اكتب في الحقل ثم اضغط الزر ليظهر النص */}
      <div className="mx-auto max-w-sm space-y-3">
        {/* نمرّر value و onChange كـ props إلى InputAnt */}
        <InputAnt value={text} onChange={(e) => setText(e.target.value)} />

        {/* نمرّر onClick كـ prop إلى الزر */}
        <Button type="primary" onClick={() => setMessage(text)}>
          عرض الرسالة
        </Button>

        {/* نمرّر message كـ prop إلى مكوّن العرض */}
        <MessageBox message={message} />
      </div>

      <HomeTab />
      <ColorTool />
    </section>
  );
}
