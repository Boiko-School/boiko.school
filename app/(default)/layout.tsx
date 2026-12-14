import '@/app/globals.css';
import type { Metadata } from 'next';
import type { ReactNode } from 'react';

export const metadata: Metadata = {
  title: 'Авторська школа Бойко — від садочка до випуску | Харків',
  description:
    'Садок, школа, онлайн-школа, програма Cambridge International та музична школа в одному місці. Запишіться на екскурсію або пробне заняття.',
  icons: { icon: '/favicon.png' },
};

export default function DefaultRootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="uk" data-nova-theme>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap" rel="stylesheet" />
      </head>
      <body>{children}</body>
    </html>
  );
}
