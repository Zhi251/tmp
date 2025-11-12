'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import Cookies from 'js-cookie';
import { useRouter } from 'next/navigation';

export default function Nav() {
  const [userInfo, setUserInfo] = useState({ email: '', username: '' });
  const [showDropdown, setShowDropdown] = useState(false);
  const router = useRouter();

  useEffect(() => {
    const loadUserInfo = () => {
      const userEmail = Cookies.get('email');

      if (userEmail) {
        setUserInfo({
          email: userEmail,
          username: userEmail.split('@')[0]
        });
      }
    };

    loadUserInfo();
  }, []);

  // 獲取用戶名的首字母（大寫）
  const getInitial = () => {
    return userInfo.username ? userInfo.username.charAt(0).toUpperCase() : 'A';
  };

  const handleLogout = () => {
    // 刪除 cookies
    Cookies.remove('token');
    Cookies.remove('email');

    // 導回首頁
    router.push('/');
  };

  return (
    <nav className="bg-gray-900 shadow-lg border-b border-gray-800">
      <div className="max-w-7xl mx-auto px-8 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <Link href="/dashboard" className="flex items-center space-x-2">
              <div className="bg-gradient-to-r from-blue-600 to-purple-600 p-2 rounded-lg shadow-lg">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 3.055A9.001 9.001 0 1020.945 13H11V3.055z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20.488 9H15V3.512A9.025 9.025 0 0120.488 9z" />
                </svg>
              </div>
              <span className="text-xl font-bold text-white">鼠定闖關管理系統</span>
            </Link>
          </div>

          <div className="relative">
            <div
              className="flex items-center space-x-3 cursor-pointer hover:opacity-80 transition-opacity"
              onClick={() => setShowDropdown(!showDropdown)}
            >
              <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-white font-semibold shadow-lg">
                {getInitial()}
              </div>
              <div className="hidden md:block">
                <p className="text-sm font-semibold text-white">{userInfo.username || '管理員'}</p>
                <p className="text-xs text-gray-400">{userInfo.email || 'admin@game.com'}</p>
              </div>
              <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </div>

            {/* 下拉選單 */}
            {showDropdown && (
              <div className="absolute right-0 mt-2 w-48 bg-gray-800 rounded-lg shadow-xl border border-gray-700 py-1 z-50">
                <button
                  onClick={handleLogout}
                  className="w-full px-4 py-2 text-left text-sm text-white hover:bg-gray-700 flex items-center space-x-2 transition-colors"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
                  </svg>
                  <span>登出</span>
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}
