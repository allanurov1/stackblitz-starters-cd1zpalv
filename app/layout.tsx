'use client'; // Обязательно оставляем это, так как используем хуки

import './globals.css';
import { PostSettingsProvider } from './admin/ads/post-settings/PostSettingsContext';
import { useTranslation } from '@/hooks/useTranslation';

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  // Теперь переменная lang будет определена
  const { lang } = useTranslation();

  return (
    <html lang={lang}>
      <body className="bg-[#f8fafc] min-h-screen font-sans antialiased text-slate-900">
        <PostSettingsProvider>
          <main className="relative">
            {children}
          </main>
        </PostSettingsProvider>
      </body>
    </html>
  );
}