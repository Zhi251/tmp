'use client'

import { useState } from 'react';
import { Plus, X } from 'lucide-react';

interface AddItemDialogProps {
  isOpen: boolean;
  onClose: () => void;
  onAdd: (itemId: string, quantity: number) => void;
}

export default function AddItemDialog({ isOpen, onClose, onAdd }: AddItemDialogProps) {
  const [itemId, setItemId] = useState('');
  const [quantity, setQuantity] = useState('1');

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (itemId.trim() && quantity) {
      const qty = parseInt(quantity);
      if (!isNaN(qty) && qty > 0) {
        onAdd(itemId.trim(), qty);
        // Reset form
        setItemId('');
        setQuantity('1');
        onClose();
      }
    }
  };

  const handleClose = () => {
    setItemId('');
    setQuantity('1');
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm">
      <div className="bg-gradient-to-br from-gray-900 via-gray-900 to-gray-800 rounded-2xl shadow-2xl border-2 border-gray-700/50 max-w-md w-full overflow-hidden">
        {/* Header */}
        <div className="bg-gradient-to-r from-blue-600 to-blue-700 px-6 py-4 flex items-center justify-between">
          <h3 className="text-xl font-bold text-white flex items-center gap-2">
            <Plus className="w-5 h-5" />
            新增道具
          </h3>
          <button
            onClick={handleClose}
            className="text-white/80 hover:text-white transition-colors p-1 hover:bg-white/10 rounded"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div>
            <label className="block text-gray-300 text-sm font-semibold mb-2">
              道具 ID <span className="text-red-400">*</span>
            </label>
            <input
              type="text"
              value={itemId}
              onChange={(e) => setItemId(e.target.value)}
              className="w-full bg-gray-800 text-white px-4 py-3 rounded-lg border border-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              placeholder="例如：ITEM001"
              required
            />
          </div>

          <div>
            <label className="block text-gray-300 text-sm font-semibold mb-2">
              數量 <span className="text-red-400">*</span>
            </label>
            <input
              type="number"
              value={quantity}
              onChange={(e) => setQuantity(e.target.value)}
              className="w-full bg-gray-800 text-white px-4 py-3 rounded-lg border border-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              placeholder="1"
              min="1"
              required
            />
          </div>

          {/* Footer */}
          <div className="flex justify-end space-x-3 pt-4">
            <button
              type="button"
              onClick={handleClose}
              className="px-5 py-2.5 bg-gray-700 hover:bg-gray-600 text-white rounded-lg transition-all duration-300 font-semibold border border-gray-600 hover:border-gray-500"
            >
              取消
            </button>
            <button
              type="submit"
              className="px-5 py-2.5 bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-500 hover:to-blue-600 text-white rounded-lg transition-all duration-300 font-semibold border border-blue-500/30 hover:border-blue-400/50 shadow-lg"
            >
              新增道具
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
