'use client';
import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Cookies from 'js-cookie';

export function useAuth() {
    const router = useRouter();

    useEffect(() => {
        const token = Cookies.get('token');

        // 如果沒有 token，重導向到登入頁面
        if (!token) {
            router.push('/');
        }
    }, [router]);

    return {
        token: Cookies.get('token'),
        email: Cookies.get('email'),
    };
}

