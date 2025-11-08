'use client'

import { AlertTriangle, X, CheckCircle, Info } from 'lucide-react';

interface ConfirmDialogProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
  title: string;
  message: string;
  confirmText?: string;
  cancelText?: string;
  isDangerous?: boolean;
  type?: 'danger' | 'warning' | 'info';
}

export default function ConfirmDialog({
  isOpen,
  onClose,
  onConfirm,
  title,
  message,
  confirmText = '確認',
  cancelText = '取消',
  isDangerous = true,
  type = 'danger',
}: ConfirmDialogProps) {
  if (!isOpen) return null;

  const handleConfirm = () => {
    onConfirm();
    onClose();
  };

  // 根據類型設定顏色主題
  const getThemeColors = () => {
    if (type === 'danger' || isDangerous) {
      return {
        gradient: 'from-red-600 to-red-700',
        bg: 'bg-red-600',
        border: 'border-red-500/50',
        shadow: 'shadow-red-500/50',
        hoverShadow: 'hover:shadow-red-500/70',
        icon: <AlertTriangle className="w-7 h-7 text-white drop-shadow-lg" />,
      };
    }
    if (type === 'warning') {
      return {
        gradient: 'from-yellow-600 to-orange-600',
        bg: 'bg-yellow-600',
        border: 'border-yellow-500/50',
        shadow: 'shadow-yellow-500/50',
        hoverShadow: 'hover:shadow-yellow-500/70',
        icon: <AlertTriangle className="w-7 h-7 text-white drop-shadow-lg" />,
      };
    }
    return {
      gradient: 'from-blue-600 to-blue-700',
      bg: 'bg-blue-600',
      border: 'border-blue-500/50',
      shadow: 'shadow-blue-500/50',
      hoverShadow: 'hover:shadow-blue-500/70',
      icon: <Info className="w-7 h-7 text-white drop-shadow-lg" />,
    };
  };

  const theme = getThemeColors();

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 animate-in fade-in duration-200">
      {/* Backdrop with blur */}
      <div
        className="absolute inset-0 bg-black/80 backdrop-blur-md animate-in fade-in duration-300"
        onClick={onClose}
      />

      {/* Modal */}
      <div className="relative bg-gradient-to-br from-gray-900 via-gray-900 to-gray-800 rounded-2xl shadow-2xl border border-gray-700/50 w-full max-w-md mx-4 overflow-hidden animate-in zoom-in slide-in-from-bottom-4 duration-300">
        {/* Decorative gradient bar at top */}
        <div className={`h-1.5 w-full bg-gradient-to-r ${theme.gradient}`} />

        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 text-gray-400 hover:text-white transition-all duration-200 hover:rotate-90 z-10"
          aria-label="關閉"
        >
          <X className="w-6 h-6" />
        </button>

        {/* Header with Icon */}
        <div className="p-8 pb-6">
          <div className="flex items-start space-x-4">
            <div className={`p-3 rounded-xl bg-gradient-to-br ${theme.gradient} ${theme.shadow} shadow-lg animate-in zoom-in duration-500 flex-shrink-0`}>
              {theme.icon}
            </div>
            <div className="flex-1 pt-1">
              <h3 className="text-2xl font-bold text-white mb-2 tracking-tight">
                {title}
              </h3>
              <div className="h-0.5 w-16 bg-gradient-to-r ${theme.gradient} rounded-full" />
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="px-8 pb-6">
          <div className="bg-gray-800/50 rounded-lg p-4 border border-gray-700/50">
            <p className="text-gray-200 text-base leading-relaxed">
              {message}
            </p>
          </div>
        </div>

        {/* Actions */}
        <div className="px-8 pb-8 flex items-center justify-end space-x-3">
          <button
            onClick={onClose}
            className="px-6 py-3 bg-gray-800 hover:bg-gray-700 text-white font-medium rounded-xl transition-all duration-200 border border-gray-700 hover:border-gray-600 hover:shadow-lg hover:shadow-gray-700/30 hover:scale-105 active:scale-95"
          >
            {cancelText}
          </button>
          <button
            onClick={handleConfirm}
            className={`px-6 py-3 font-semibold rounded-xl transition-all duration-200 shadow-xl ${theme.shadow} ${theme.hoverShadow} hover:scale-105 active:scale-95 bg-gradient-to-r ${theme.gradient} text-white border ${theme.border} relative overflow-hidden group`}
          >
            <span className="relative z-10">{confirmText}</span>
            <div className="absolute inset-0 bg-white/0 group-hover:bg-white/10 transition-all duration-200" />
          </button>
        </div>

        {/* Decorative glow effect */}
        <div className={`absolute -bottom-20 -right-20 w-40 h-40 bg-gradient-to-br ${theme.gradient} opacity-10 blur-3xl rounded-full pointer-events-none`} />
        <div className={`absolute -top-20 -left-20 w-40 h-40 bg-gradient-to-br ${theme.gradient} opacity-10 blur-3xl rounded-full pointer-events-none`} />
      </div>
    </div>
  );
}
