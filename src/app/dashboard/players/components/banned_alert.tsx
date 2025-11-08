'use client'

import { X, AlertTriangle, Shield } from 'lucide-react';
import { useState } from 'react';

interface BanDialogProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: (reason: string) => void;
  playerName: string;
  actionType: 'ban' | 'unban';
}

export default function BanDialog({
  isOpen,
  onClose,
  onConfirm,
  playerName,
  actionType,
}: BanDialogProps) {
  const [reason, setReason] = useState('');

  if (!isOpen) return null;

  const handleConfirm = () => {
    if (reason.trim()) {
      onConfirm(reason);
      setReason('');
      onClose();
    }
  };

  const handleClose = () => {
    setReason('');
    onClose();
  };

  const isBan = actionType === 'ban';
  const title = isBan ? '封禁玩家' : '解除封禁';
  const message = isBan
    ? `確定要封禁玩家 ${playerName} 嗎？`
    : `確定要解除 ${playerName} 的封禁嗎？`;
  const placeholder = isBan ? '請輸入封禁原因...' : '請輸入解除原因...';
  const confirmText = isBan ? '確認封禁' : '確認解除';

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm animate-fade-in">
      <div className="bg-gray-900 rounded-2xl shadow-2xl border border-gray-800 max-w-md w-full overflow-hidden animate-fade-in-up">
        {/* Header */}
        <div className={`px-6 py-4 border-b border-gray-800 ${isBan ? 'bg-gradient-to-r from-red-600/20 to-red-700/20' : 'bg-gradient-to-r from-green-600/20 to-green-700/20'}`}>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              {isBan ? (
                <div className="p-2 bg-red-600 rounded-lg">
                  <AlertTriangle className="w-6 h-6 text-white" />
                </div>
              ) : (
                <div className="p-2 bg-green-600 rounded-lg">
                  <Shield className="w-6 h-6 text-white" />
                </div>
              )}
              <h3 className="text-xl font-bold text-white">{title}</h3>
            </div>
            <button
              onClick={handleClose}
              className="text-gray-400 hover:text-white transition-colors p-1 hover:bg-gray-800 rounded-lg"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Body */}
        <div className="px-6 py-6 space-y-4">
          <p className="text-gray-300 text-base">{message}</p>

          <div className="space-y-2">
            <label className="block text-sm font-medium text-gray-400">
              {isBan ? '封禁原因' : '解除原因'} <span className="text-red-400">*</span>
            </label>
            <textarea
              value={reason}
              onChange={(e) => setReason(e.target.value)}
              placeholder={placeholder}
              rows={4}
              className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all resize-none"
            />
            {reason.trim() === '' && (
              <p className="text-sm text-gray-500">請輸入原因後才能繼續</p>
            )}
          </div>
        </div>

        {/* Footer */}
        <div className="px-6 py-4 bg-gray-800/50 border-t border-gray-800 flex gap-3 justify-end">
          <button
            onClick={handleClose}
            className="px-5 py-2.5 bg-gray-700 hover:bg-gray-600 text-white font-medium rounded-lg transition-colors"
          >
            取消
          </button>
          <button
            onClick={handleConfirm}
            disabled={reason.trim() === ''}
            className={`px-5 py-2.5 font-medium rounded-lg transition-all ${
              reason.trim() === ''
                ? 'bg-gray-700 text-gray-500 cursor-not-allowed'
                : isBan
                  ? 'bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800 text-white shadow-lg hover:shadow-xl hover:shadow-red-500/30'
                  : 'bg-gradient-to-r from-green-600 to-green-700 hover:from-green-700 hover:to-green-800 text-white shadow-lg hover:shadow-xl hover:shadow-green-500/30'
            }`}
          >
            {confirmText}
          </button>
        </div>
      </div>
    </div>
  );
}

