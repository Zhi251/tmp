'use client'

import { CheckCircle, X, Upload } from 'lucide-react';
import { useEffect } from 'react';

interface UploadSuccessDialogProps {
  isOpen: boolean;
  onClose: () => void;
  successCount: number;
  failCount: number;
  failedMaps?: Array<{ name: string; errorMessage: string | null }>;
}

export default function UploadSuccessDialog({
  isOpen,
  onClose,
  successCount,
  failCount,
  failedMaps = [],
}: UploadSuccessDialogProps) {
  // Auto close after 5 seconds if all uploads succeeded
  useEffect(() => {
    if (isOpen && failCount === 0) {
      const timer = setTimeout(() => {
        onClose();
      }, 5000);
      return () => clearTimeout(timer);
    }
  }, [isOpen, failCount, onClose]);

  if (!isOpen) return null;

  const hasFailures = failCount > 0;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm animate-fade-in">
      <div className="bg-gray-900 rounded-2xl shadow-2xl border border-gray-800 max-w-md w-full overflow-hidden animate-fade-in-up">
        {/* Header */}
        <div className={`px-6 py-4 border-b border-gray-800 bg-gradient-to-r ${hasFailures ? 'from-yellow-600/20 to-orange-700/20' : 'from-green-600/20 to-green-700/20'}`}>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className={`p-2 rounded-full bg-gray-900/50 ${hasFailures ? 'text-yellow-400' : 'text-green-400'}`}>
                {hasFailures ? <Upload className="w-6 h-6" /> : <CheckCircle className="w-6 h-6" />}
              </div>
              <h3 className="text-xl font-bold text-white">
                {hasFailures ? '上傳完成' : '上傳成功'}
              </h3>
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
            <div className={`p-4 rounded-full bg-gradient-to-r ${hasFailures ? 'from-yellow-600/20 to-orange-700/20 border border-yellow-500/40' : 'from-green-600/20 to-green-700/20 border border-green-500/40'}`}>
              {hasFailures ? (
                <Upload className="w-16 h-16 text-yellow-400" />
              ) : (
                <CheckCircle className="w-16 h-16 text-green-400" />
              )}
            </div>
          </div>

          <div className="text-center space-y-3">
            <p className="text-gray-300 text-lg font-medium">
              成功上傳 <span className="text-green-400 font-bold">{successCount}</span> 個地圖
            </p>

            {hasFailures && (
              <p className="text-gray-300 text-lg font-medium">
                失敗 <span className="text-red-400 font-bold">{failCount}</span> 個地圖
              </p>
            )}

            {hasFailures && failedMaps.length > 0 && (
              <div className="mt-4 max-h-48 overflow-y-auto">
                <p className="text-sm text-gray-400 mb-2">失敗詳情：</p>
                <div className="space-y-2">
                  {failedMaps.map((map, index) => (
                    <div
                      key={index}
                      className="bg-red-900/20 border border-red-500/30 rounded-lg p-3 text-left"
                    >
                      <p className="text-sm text-gray-300 font-medium">{map.name}</p>
                      <p className="text-xs text-red-400 mt-1">
                        {map.errorMessage || '未知錯誤'}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          <div className="mt-6 flex justify-center">
            <button
              onClick={onClose}
              className={`px-6 py-2.5 bg-gradient-to-r ${hasFailures ? 'from-yellow-600 to-orange-700 hover:from-yellow-700 hover:to-orange-800' : 'from-green-600 to-green-700 hover:from-green-700 hover:to-green-800'} text-white font-semibold rounded-lg transition-all duration-200 shadow-lg hover:shadow-xl transform hover:scale-105`}
            >
              確定
            </button>
          </div>
        </div>

        {/* Auto-close progress bar (only if all succeeded) */}
        {!hasFailures && (
          <div className="h-1 bg-gray-800 overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-green-600 to-green-700"
              style={{
                animation: 'progress 5s linear forwards'
              }}
            />
          </div>
        )}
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
        @keyframes fade-in {
          from {
            opacity: 0;
          }
          to {
            opacity: 1;
          }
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
        .animate-fade-in {
          animation: fade-in 0.2s ease-out;
        }
        .animate-fade-in-up {
          animation: fade-in-up 0.3s ease-out;
        }
      `}</style>
    </div>
  );
}

