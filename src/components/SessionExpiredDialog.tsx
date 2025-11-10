'use client';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { AlertCircle } from 'lucide-react';

interface SessionExpiredDialogProps {
    isOpen: boolean;
    onClose: () => void;
}

export default function SessionExpiredDialog({ isOpen, onClose }: SessionExpiredDialogProps) {
    const router = useRouter();
    const [countdown, setCountdown] = useState(5);

    useEffect(() => {
        if (isOpen) {
            const timer = setInterval(() => {
                setCountdown((prev) => {
                    if (prev <= 1) {
                        clearInterval(timer);
                        router.push('/');
                        return 0;
                    }
                    return prev - 1;
                });
            }, 1000);

            return () => clearInterval(timer);
        }
    }, [isOpen, router]);

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm">
            <div className="bg-gradient-to-br from-gray-800 to-gray-900 border border-red-500/50 rounded-xl p-6 max-w-md w-full mx-4 shadow-2xl">
                <div className="flex items-center gap-3 mb-4">
                    <div className="p-2 bg-red-500/20 rounded-full">
                        <AlertCircle className="text-red-400" size={24} />
                    </div>
                    <h2 className="text-xl font-bold text-red-400">登入逾時</h2>
                </div>

                <p className="text-gray-300 mb-6">
                    您的登入已過期，請重新登入以繼續使用系統。
                </p>

                <div className="text-center text-sm text-gray-400 mb-4">
                    {countdown} 秒後自動跳轉到登入頁面...
                </div>

                <button
                    onClick={() => {
                        onClose();
                        router.push('/');
                    }}
                    className="w-full py-2 bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800 text-white font-semibold rounded-lg transition-all"
                >
                    立即返回登入
                </button>
            </div>
        </div>
    );
}
