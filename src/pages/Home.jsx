import { Button } from 'antd';
import HomeTab from '../components/HomeTab';


export default function Home() {

        return (


            <section className="space-y-4 py-6">
                <h1>الصفحة الرئيسية</h1>
                <p className="mx-auto max-w-prose text-lg leading-relaxed text-gray-600 dark:text-gray-300">
                    مرحبًا بك في موقعنا.
                </p>
                <Button type="primary">Button</Button>
                <HomeTab />
            </section>
        );
    }
