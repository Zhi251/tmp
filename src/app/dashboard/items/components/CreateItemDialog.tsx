'use client'

import { useState } from 'react';
import { X, Package } from 'lucide-react';

interface CreateItemDialogProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: (item: { id: string; name: string; description: string }) => void;
}

export default function CreateItemDialog({ isOpen, onClose, onConfirm }: CreateItemDialogProps) {
  const [itemId, setItemId] = useState('');
  const [itemName, setItemName] = useState('');
  const [itemDescription, setItemDescription] = useState('');

  const handleClose = () => {
    setItemId('');
    setItemName('');
    setItemDescription('');
    onClose();
  };

  const handleSubmit = () => {
    if (itemId.trim() && itemName.trim()) {
      onConfirm({
        id: itemId.trim(),
        name: itemName.trim(),
        description: itemDescription.trim()
      });
      setItemId('');
      setItemName('');
      setItemDescription('');
    }
  };

  const isFormValid = itemId.trim() !== '' && itemName.trim() !== '';

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm">
      <div className="bg-gradient-to-br from-gray-900 via-gray-900 to-gray-800 rounded-2xl shadow-2xl border-2 border-gray-700/50 max-w-md w-full overflow-hidden">
        {/* Header */}
        <div className="bg-gradient-to-r from-blue-900/40 via-blue-800/40 to-cyan-900/40 px-6 py-5 border-b-2 border-blue-500/40">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="p-2 bg-blue-500/20 rounded-lg">
                <Package className="w-5 h-5 text-blue-300" />
              </div>
              <h3 className="text-xl font-bold text-white">創建新道具</h3>
            </div>
            <button
              onClick={handleClose}
              className="text-gray-400 hover:text-white transition-colors p-1 hover:bg-gray-700 rounded-lg"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Body */}
        <div className="p-6 space-y-5">
          {/* Item ID Input */}
          <div>
            <label className="block text-sm font-semibold text-gray-300 mb-2">
              道具 ID <span className="text-red-400">*</span>
            </label>
            <input
              type="text"
              value={itemId}
              onChange={(e) => setItemId(e.target.value)}
              placeholder="例如: ITEM005"
              className="w-full bg-gray-800/50 text-white border-2 border-gray-600 rounded-lg px-4 py-3 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 outline-none transition-all placeholder-gray-500"
            />
          </div>

          {/* Item Name Input */}
          <div>
            <label className="block text-sm font-semibold text-gray-300 mb-2">
              道具名稱 <span className="text-red-400">*</span>
            </label>
            <input
              type="text"
              value={itemName}
              onChange={(e) => setItemName(e.target.value)}
              placeholder="例如: 傳說之劍"
              className="w-full bg-gray-800/50 text-white border-2 border-gray-600 rounded-lg px-4 py-3 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 outline-none transition-all placeholder-gray-500"
            />
          </div>

          {/* Item Description Input */}
          <div>
            <label className="block text-sm font-semibold text-gray-300 mb-2">
              道具描述
            </label>
            <textarea
              value={itemDescription}
              onChange={(e) => setItemDescription(e.target.value)}
              placeholder="輸入道具描述..."
              rows={4}
              className="w-full bg-gray-800/50 text-white border-2 border-gray-600 rounded-lg px-4 py-3 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 outline-none transition-all placeholder-gray-500 resize-none"
            />
          </div>

          {/* Status Info */}
          <div className="bg-blue-900/20 border border-blue-500/30 rounded-lg p-4">
            <p className="text-sm text-blue-200">
              <span className="font-semibold">提示：</span> 新創建的道具預設為「未上架」狀態
            </p>
          </div>
        </div>

        {/* Footer */}
        <div className="bg-gray-900/50 px-6 py-4 border-t border-gray-700/50 flex justify-end space-x-3">
          <button
            onClick={handleClose}
            className="px-5 py-2.5 bg-gray-700 hover:bg-gray-600 text-white rounded-lg transition-all duration-300 font-semibold border border-gray-600 hover:border-gray-500"
          >
            取消
          </button>
          <button
            onClick={handleSubmit}
            disabled={!isFormValid}
            className={`px-5 py-2.5 rounded-lg transition-all duration-300 font-semibold border ${
              isFormValid
                ? 'bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-500 hover:to-blue-600 text-white border-blue-500/30 hover:border-blue-400/50 shadow-lg shadow-blue-900/30 hover:shadow-blue-500/40'
                : 'bg-gray-700 text-gray-500 border-gray-600 cursor-not-allowed'
            }`}
          >
            創建
          </button>
        </div>
      </div>
    </div>
  );
}
