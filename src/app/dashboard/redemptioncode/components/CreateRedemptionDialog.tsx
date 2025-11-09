'use client'

import { useState } from 'react';
import { X, Gem, Hash } from 'lucide-react';

interface CreateRedemptionDialogProps {
  isOpen: boolean;
  onClose: () => void;
  onCreate: (diamond: number, num: number) => void;
}

export default function CreateRedemptionDialog({ isOpen, onClose, onCreate }: CreateRedemptionDialogProps) {
  const [diamond, setDiamond] = useState<number>(100);
  const [num, setNum] = useState<number>(1);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (diamond > 0 && num > 0) {
      onCreate(diamond, num);
      setDiamond(100);
      setNum(1);
      onClose();
    }
  };

  const handleClose = () => {
    setDiamond(100);
    setNum(1);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm">
      <div className="bg-gradient-to-br from-gray-900 via-gray-900 to-gray-800 rounded-2xl shadow-2xl border-2 border-gray-700/50 max-w-md w-full overflow-hidden">
        {/* Header */}
        <div className="bg-gradient-to-r from-purple-900/50 via-purple-800/50 to-pink-900/50 px-6 py-4 border-b border-purple-500/30 flex items-center justify-between">
          <h3 className="text-xl font-bold text-white">新增序號</h3>
          <button
            onClick={handleClose}
            className="p-1.5 hover:bg-white/10 rounded-lg transition-colors"
          >
            <X className="w-5 h-5 text-gray-300" />
          </button>
        </div>

        {/* Body */}
        <form onSubmit={handleSubmit} className="p-6 space-y-6">
          <div>
            <label className="block text-sm font-semibold text-gray-300 mb-2.5">
              <div className="flex items-center space-x-2">
                <Gem className="w-4 h-4 text-cyan-400" />
                <span>鑽石數量</span>
              </div>
            </label>
            <input
              type="number"
              min="1"
              value={diamond}
              onChange={(e) => setDiamond(parseInt(e.target.value) || 0)}
              className="w-full bg-gray-800/80 text-white border border-gray-700/50 rounded-lg px-4 py-3 focus:ring-2 focus:ring-purple-500/30 focus:border-purple-400 outline-none transition-all"
              placeholder="請輸入鑽石數量"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-300 mb-2.5">
              <div className="flex items-center space-x-2">
                <Hash className="w-4 h-4 text-purple-400" />
                <span>生成數量</span>
              </div>
            </label>
            <input
              type="number"
              min="1"
              value={num}
              onChange={(e) => setNum(parseInt(e.target.value) || 0)}
              className="w-full bg-gray-800/80 text-white border border-gray-700/50 rounded-lg px-4 py-3 focus:ring-2 focus:ring-purple-500/30 focus:border-purple-400 outline-none transition-all"
              placeholder="請輸入要生成的序號數量"
              required
            />
            <p className="mt-2 text-xs text-gray-400">
              將生成 {num} 個包含 {diamond} 鑽石的序號
            </p>
          </div>

          {/* Footer */}
          <div className="flex justify-end space-x-3 pt-4 border-t border-gray-700/50">
            <button
              type="button"
              onClick={handleClose}
              className="px-5 py-2.5 bg-gray-700 hover:bg-gray-600 text-white rounded-lg transition-all duration-300 font-semibold border border-gray-600 hover:border-gray-500"
            >
              取消
            </button>
            <button
              type="submit"
              className="px-5 py-2.5 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-500 hover:to-pink-500 text-white rounded-lg transition-all duration-300 font-semibold shadow-lg hover:shadow-purple-500/50 border border-purple-400/30"
            >
              建立序號
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
