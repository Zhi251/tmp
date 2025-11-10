'use client';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Cookies from 'js-cookie';
import { checkTokenStatus, logout } from './auth';

export function useAuth() {
    const router = useRouter();
    const [isChecking, setIsChecking] = useState(true);

    useEffect(() => {
        const validateToken = async () => {
            const token = Cookies.get('token');

            // 如果沒有 token，重導向到登入頁面
            if (!token) {
                router.push('/');
                return;
            }

            try {
                // 呼叫 API 檢查 token 狀態
                const response = await checkTokenStatus(token);

                if (response.statusCode === 1 && response.data) {
                    const { status } = response.data;

                    // 如果 token 過期或無效，登出並重導向
                    if (status === 'EXPIRED' || status === 'INVALID') {
                        logout();
                        router.push('/');
                    } else {
                        setIsChecking(false);
                    }
                } else {
                    // API 回應異常，登出
                    logout();
                    router.push('/');
                }
            } catch (error) {
                console.error('Token validation failed:', error);
                // 驗證失敗，登出並重導向
                logout();
                router.push('/');
            }
        };

        validateToken();
    }, [router]);

    return {
        token: Cookies.get('token'),
        email: Cookies.get('email'),
        isChecking,
    };
}
