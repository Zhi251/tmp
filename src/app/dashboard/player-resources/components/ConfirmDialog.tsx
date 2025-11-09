'use client'

import { AlertTriangle, CheckCircle, Info } from 'lucide-react';
import { useEffect } from 'react';

interface ConfirmDialogProps {
  isOpen: boolean;
  title: string;
  message: string;
  confirmText?: string;
  cancelText?: string;
  onConfirm: () => void;
  onCancel: () => void;
  type?: 'warning' | 'danger' | 'success' | 'info';
  showCancelButton?: boolean; // 是否顯示取消按鈕
  autoCloseDelay?: number; // 自動關閉延遲（毫秒），0 表示不自動關閉
}

export default function ConfirmDialog({
  isOpen,
  title,
  message,
  confirmText = '確定',
  cancelText = '取消',
  onConfirm,
  onCancel,
  type = 'warning',
  showCancelButton = true,
  autoCloseDelay = 0
}: ConfirmDialogProps) {
  // 自動關閉邏輯
  useEffect(() => {
    if (isOpen && autoCloseDelay > 0) {
      const timer = setTimeout(() => {
        onCancel();
      }, autoCloseDelay);

      return () => clearTimeout(timer);
    }
  }, [isOpen, autoCloseDelay, onCancel]);

  if (!isOpen) return null;

  const colors = {
    warning: {
      icon: 'text-yellow-400',
      bg: 'bg-yellow-500/20',
      border: 'border-yellow-500/40',
      button: 'bg-gradient-to-r from-yellow-600 to-yellow-700 hover:from-yellow-500 hover:to-yellow-600 shadow-yellow-900/30 hover:shadow-yellow-500/40 border-yellow-500/30 hover:border-yellow-400/50'
    },
    danger: {
      icon: 'text-red-400',
      bg: 'bg-red-500/20',
      border: 'border-red-500/40',
      button: 'bg-gradient-to-r from-red-600 to-red-700 hover:from-red-500 hover:to-red-600 shadow-red-900/30 hover:shadow-red-500/40 border-red-500/30 hover:border-red-400/50'
    },
    success: {
      icon: 'text-green-400',
      bg: 'bg-green-500/20',
      border: 'border-green-500/40',
      button: 'bg-gradient-to-r from-green-600 to-green-700 hover:from-green-500 hover:to-green-600 shadow-green-900/30 hover:shadow-green-500/40 border-green-500/30 hover:border-green-400/50'
    },
    info: {
      icon: 'text-blue-400',
      bg: 'bg-blue-500/20',
      border: 'border-blue-500/40',
      button: 'bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-500 hover:to-blue-600 shadow-blue-900/30 hover:shadow-blue-500/40 border-blue-500/30 hover:border-blue-400/50'
    }
  };

  const color = colors[type];

  const getIcon = () => {
    switch (type) {
      case 'success':
        return <CheckCircle className={`w-6 h-6 ${color.icon}`} />;
      case 'info':
        return <Info className={`w-6 h-6 ${color.icon}`} />;
      default:
        return <AlertTriangle className={`w-6 h-6 ${color.icon}`} />;
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm">
      <div className="bg-gradient-to-br from-gray-900 via-gray-900 to-gray-800 rounded-2xl shadow-2xl border-2 border-gray-700/50 max-w-md w-full overflow-hidden">
        {/* Body */}
        <div className="p-6">
          <div className="flex items-start space-x-4">
            <div className={`p-3 ${color.bg} rounded-full border-2 ${color.border} flex-shrink-0`}>
              {getIcon()}
            </div>
            <div className="flex-1 pt-1">
              <h3 className="text-xl font-bold text-white mb-2">{title}</h3>
              <p className="text-gray-300 text-sm leading-relaxed">{message}</p>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="bg-gray-900/50 px-6 py-4 border-t border-gray-700/50 flex justify-end space-x-3">
          {showCancelButton && (
            <button
              onClick={onCancel}
              className="px-5 py-2.5 bg-gray-700 hover:bg-gray-600 text-white rounded-lg transition-all duration-300 font-semibold border border-gray-600 hover:border-gray-500"
            >
              {cancelText}
            </button>
          )}
          <button
            onClick={() => {
              onConfirm();
              onCancel();
            }}
            className={`px-5 py-2.5 rounded-lg transition-all duration-300 font-semibold border shadow-lg ${color.button}`}
          >
            {confirmText}
          </button>
        </div>
      </div>
    </div>
  );
}
