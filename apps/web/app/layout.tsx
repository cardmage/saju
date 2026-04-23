import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: '사주 보기 — 당신의 사주팔자',
  description: '생년월일시를 입력하면 사주팔자(四柱八字)를 보여드립니다.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko">
      <body className="min-h-screen flex flex-col font-sans">
        <header className="bg-stone-800 text-stone-100 py-4">
          <div className="container mx-auto px-4">
            <h1 className="text-2xl font-serif font-bold text-center">🏯 사주 보기</h1>
          </div>
        </header>
        <main className="flex-1 container mx-auto px-4 py-8">
          {children}
        </main>
        <footer className="bg-stone-100 text-stone-600 py-4 text-center text-sm">
          <p>사주 보기 — 생년월일시로 사주팔자를 알아보세요</p>
        </footer>
      </body>
    </html>
  );
}
