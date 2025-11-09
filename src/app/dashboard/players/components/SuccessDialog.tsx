'use client'

import { CheckCircle, X } from 'lucide-react';
import { useEffect } from 'react';

interface SuccessDialogProps {
  isOpen: boolean;
  onClose: () => void;
  message: string;
  type: 'ban' | 'unban';
}

export default function SuccessDialog({
  isOpen,
  onClose,
  message,
  type,
}: SuccessDialogProps) {
  // Auto close after 3 seconds
  useEffect(() => {
    if (isOpen) {
      const timer = setTimeout(() => {
        onClose();
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const isBan = type === 'ban';
  const bgColor = isBan ? 'from-red-600/20 to-red-700/20' : 'from-green-600/20 to-green-700/20';
  const iconColor = isBan ? 'text-red-400' : 'text-green-400';
  const borderColor = isBan ? 'border-red-500/40' : 'border-green-500/40';

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm animate-fade-in">
      <div className={`bg-gray-900 rounded-2xl shadow-2xl border border-gray-800 max-w-md w-full overflow-hidden animate-fade-in-up`}>
        {/* Header */}
        <div className={`px-6 py-4 border-b border-gray-800 bg-gradient-to-r ${bgColor}`}>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className={`p-2 rounded-full bg-gray-900/50 ${iconColor}`}>
                <CheckCircle className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-white">操作成功</h3>
            </div>
            <button
              onClick={onClose}
              className="p-2 hover:bg-gray-800/50 rounded-lg transition-colors group"
            >
              <X className="w-5 h-5 text-gray-400 group-hover:text-white transition-colors" />
            </button>
          </div>
        </div>

        {/* Content */}
        <div className="p-6">
          <div className="flex items-center justify-center mb-4">
            <div className={`p-4 rounded-full bg-gradient-to-r ${bgColor} border ${borderColor}`}>
              <CheckCircle className={`w-16 h-16 ${iconColor}`} />
            </div>
          </div>
          <p className="text-center text-gray-300 text-lg font-medium">
            {message}
          </p>
          <div className="mt-6 flex justify-center">
            <button
              onClick={onClose}
              className={`px-6 py-2.5 bg-gradient-to-r ${isBan ? 'from-red-600 to-red-700 hover:from-red-700 hover:to-red-800' : 'from-green-600 to-green-700 hover:from-green-700 hover:to-green-800'} text-white font-semibold rounded-lg transition-all duration-200 shadow-lg hover:shadow-xl transform hover:scale-105`}
            >
              確定
            </button>
          </div>
        </div>

        {/* Auto-close progress bar */}
        <div className="h-1 bg-gray-800 overflow-hidden">
          <div
            className={`h-full bg-gradient-to-r ${isBan ? 'from-red-600 to-red-700' : 'from-green-600 to-green-700'} animate-progress`}
            style={{
              animation: 'progress 3s linear forwards'
            }}
          />
        </div>
      </div>

      <style jsx>{`
        @keyframes progress {
          from {
            width: 100%;
          }
          to {
            width: 0%;
          }
        }
        .animate-progress {
          animation: progress 3s linear forwards;
        }
        @keyframes fade-in {
          from {
            opacity: 0;
          }
          to {
            opacity: 1;
          }
        }
        .animate-fade-in {
          animation: fade-in 0.2s ease-out;
        }
        @keyframes fade-in-up {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-fade-in-up {
          animation: fade-in-up 0.3s ease-out;
        }
      `}</style>
    </div>
  );
}

