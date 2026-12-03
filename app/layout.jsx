import './globals.css';

export const metadata = {
  title: 'Авторська школа Бойка — від садочка до випуску | Харків',
  description:
    'Садок, школа, онлайн-школа, програма Cambridge International та музична школа в одному місці. Запишіться на екскурсію або пробне заняття.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="uk" data-nova-theme>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Montserrat:wght@500;600;700&display=swap" rel="stylesheet" />
      </head>
      <body>{children}</body>
    </html>
  );
}
