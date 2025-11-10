'use client'

import { AlertTriangle, X, CheckCircle } from 'lucide-react';

interface ConfirmDialogProps {
  isOpen: boolean;
  title: string;
  message: string;
  onConfirm: () => void;
  onCancel: () => void;
  type?: 'warning' | 'danger' | 'success' | 'info';
}

export default function ConfirmDialog({
  isOpen,
  title,
  message,
  onConfirm,
  onCancel,
  type = 'warning'
}: ConfirmDialogProps) {
  if (!isOpen) return null;

  const getTypeStyles = () => {
    switch (type) {
      case 'danger':
        return {
          bg: 'from-red-900/50 via-red-800/50 to-red-900/50',
          icon: AlertTriangle,
          iconColor: 'text-red-300',
          iconBg: 'bg-red-500/20',
          border: 'border-red-500/30',
          button: 'from-red-600 to-red-700 hover:from-red-500 hover:to-red-600'
        };
      case 'success':
        return {
          bg: 'from-green-900/50 via-green-800/50 to-green-900/50',
          icon: CheckCircle,
          iconColor: 'text-green-300',
          iconBg: 'bg-green-500/20',
          border: 'border-green-500/30',
          button: 'from-green-600 to-green-700 hover:from-green-500 hover:to-green-600'
        };
      case 'info':
        return {
          bg: 'from-blue-900/50 via-blue-800/50 to-blue-900/50',
          icon: AlertTriangle,
          iconColor: 'text-blue-300',
          iconBg: 'bg-blue-500/20',
          border: 'border-blue-500/30',
          button: 'from-blue-600 to-blue-700 hover:from-blue-500 hover:to-blue-600'
        };
      default:
        return {
          bg: 'from-yellow-900/50 via-yellow-800/50 to-yellow-900/50',
          icon: AlertTriangle,
          iconColor: 'text-yellow-300',
          iconBg: 'bg-yellow-500/20',
          border: 'border-yellow-500/30',
          button: 'from-yellow-600 to-yellow-700 hover:from-yellow-500 hover:to-yellow-600'
        };
    }
  };

  const styles = getTypeStyles();
  const IconComponent = styles.icon;
  const isSuccessOrInfo = type === 'success' || type === 'info';

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 z-50 animate-in fade-in duration-200">
      <div className="bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 rounded-2xl shadow-2xl max-w-md w-full overflow-hidden border border-gray-700/50 animate-in zoom-in-95 duration-200">
        <div className={`bg-gradient-to-r ${styles.bg} px-6 py-5 border-b ${styles.border}`}>
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className={`p-2.5 ${styles.iconBg} rounded-lg ring-1 ring-${type}-400/30`}>
                <IconComponent className={`w-6 h-6 ${styles.iconColor}`} />
              </div>
              <h2 className="text-xl font-bold text-white">{title}</h2>
            </div>
            <button
              onClick={isSuccessOrInfo ? onConfirm : onCancel}
              className="p-2 hover:bg-white/10 rounded-lg transition-colors duration-200 text-gray-300 hover:text-white"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        <div className="p-6">
          <p className="text-gray-300 leading-relaxed">{message}</p>
        </div>

        <div className="px-6 pb-6 flex space-x-3">
          {isSuccessOrInfo ? (
            <button
              onClick={onConfirm}
              className={`w-full px-6 py-3 bg-gradient-to-r ${styles.button} text-white rounded-xl transition-all duration-300 font-semibold shadow-lg`}
            >
              確認
            </button>
          ) : (
            <>
              <button
                onClick={onCancel}
                className="flex-1 px-6 py-3 bg-gray-700 hover:bg-gray-600 text-white rounded-xl transition-all duration-300 font-semibold shadow-lg"
              >
                取消
              </button>
              <button
                onClick={onConfirm}
                className={`flex-1 px-6 py-3 bg-gradient-to-r ${styles.button} text-white rounded-xl transition-all duration-300 font-semibold shadow-lg`}
              >
                確認
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
