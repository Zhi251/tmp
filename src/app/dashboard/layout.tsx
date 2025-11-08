'use client';
import Nav from './Nav';
import { useAuth } from '@/lib/useAuth';

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  // 使用身份驗證 hook，沒有 token 會自動導向登入頁
  useAuth();

  return (
    <div className="min-h-screen bg-black">
      <Nav />
      <main className="max-w-7xl mx-auto p-8">
        {children}
      </main>
    </div>
  );
}
