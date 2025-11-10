'use client';
import Nav from './Nav';
import { useAuth } from '@/lib/useAuth';

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  // 使用身份驗證 hook，沒有 token 會自動導向登入頁
  const { isChecking } = useAuth();

  // 如果正在檢查 token，顯示載入畫面
  if (isChecking) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-cyan-500 mx-auto mb-4"></div>
          <p className="text-gray-400">驗證登入狀態中...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-black">
      <Nav />
      <main className="max-w-7xl mx-auto p-8">
        {children}
      </main>
    </div>
  );
}
