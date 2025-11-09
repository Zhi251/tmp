'use client'

import { CheckCircle } from 'lucide-react';

interface SuccessDialogProps {
  isOpen: boolean;
  title: string;
  message: string;
  onClose: () => void;
}

export default function SuccessDialog({
  isOpen,
  title,
  message,
  onClose
}: SuccessDialogProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm">
      <div className="bg-gradient-to-br from-gray-900 via-gray-900 to-gray-800 rounded-2xl shadow-2xl border-2 border-gray-700/50 max-w-md w-full overflow-hidden">
        {/* Body */}
        <div className="p-6">
          <div className="flex items-start space-x-4">
            <div className="p-3 bg-green-500/20 rounded-full border-2 border-green-500/40 flex-shrink-0">
              <CheckCircle className="w-6 h-6 text-green-400" />
            </div>
            <div className="flex-1 pt-1">
              <h3 className="text-xl font-bold text-white mb-2">{title}</h3>
              <p className="text-gray-300 text-sm leading-relaxed">{message}</p>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="bg-gray-900/50 px-6 py-4 border-t border-gray-700/50 flex justify-end">
          <button
            onClick={onClose}
            className="px-5 py-2.5 bg-gradient-to-r from-green-600 to-green-700 hover:from-green-500 hover:to-green-600 text-white rounded-lg transition-all duration-300 font-semibold border border-green-500/30 hover:border-green-400/50 shadow-lg hover:shadow-green-500/40"
          >
            確定
          </button>
        </div>
      </div>
    </div>
  );
}

