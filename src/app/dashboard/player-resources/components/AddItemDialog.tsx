'use client'

import { useState, useEffect } from 'react';
import { Plus, X, ChevronDown } from 'lucide-react';
import { GetAllProps } from '@/lib/resources';

interface AddItemDialogProps {
  isOpen: boolean;
  onClose: () => void;
  onAdd: (itemId: string, quantity: number) => void;
  existingItemIds: string[]; // 玩家已有的道具 ID 列表
}

interface PropItem {
  propsId: string;
  propsName: string;
  view: boolean;
  currency: string;
  price: number;
}

export default function AddItemDialog({ isOpen, onClose, onAdd, existingItemIds }: AddItemDialogProps) {
  const [itemId, setItemId] = useState('');
  const [quantity, setQuantity] = useState('1');
  const [allProps, setAllProps] = useState<PropItem[]>([]);
  const [availableProps, setAvailableProps] = useState<PropItem[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  // 獲取所有道具
  useEffect(() => {
    const fetchProps = async () => {
      if (isOpen) {
        setIsLoading(true);
        try {
          const result = await GetAllProps();
          if (result.statusCode === 1) {
            setAllProps(result.data.data);
          }
        } catch (error) {
          console.error('Failed to fetch props:', error);
        } finally {
          setIsLoading(false);
        }
      }
    };

    fetchProps();
  }, [isOpen]);

  // 過濾掉玩家已有的道具
  useEffect(() => {
    const filtered = allProps.filter(prop => !existingItemIds.includes(prop.propsId));
    setAvailableProps(filtered);
    // 如果當前選中的道具不在可用列表中，清空選擇
    if (itemId && !filtered.find(p => p.propsId === itemId)) {
      setItemId('');
    }
  }, [allProps, existingItemIds, itemId]);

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

  const selectedProp = availableProps.find(p => p.propsId === itemId);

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
              選擇道具 <span className="text-red-400">*</span>
            </label>
            {isLoading ? (
              <div className="w-full bg-gray-800 text-gray-400 px-4 py-3 rounded-lg border border-gray-700 flex items-center justify-center">
                <div className="inline-block animate-spin rounded-full h-4 w-4 border-b-2 border-blue-500 mr-2"></div>
                載入道具中...
              </div>
            ) : availableProps.length === 0 ? (
              <div className="w-full bg-gray-800 text-gray-400 px-4 py-3 rounded-lg border border-gray-700 text-center">
                沒有可新增的道具（所有道具都已擁有）
              </div>
            ) : (
              <div className="relative">
                <select
                  value={itemId}
                  onChange={(e) => setItemId(e.target.value)}
                  className="w-full bg-gray-800 text-white px-4 py-3 pr-10 rounded-lg border border-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent appearance-none cursor-pointer"
                  required
                >
                  <option value="">請選擇道具</option>
                  {availableProps.map((prop) => (
                    <option key={prop.propsId} value={prop.propsId}>
                      {prop.propsName} ({prop.propsId})
                    </option>
                  ))}
                </select>
                <ChevronDown className="absolute right-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400 pointer-events-none" />
              </div>
            )}
            {selectedProp && (
              <div className="mt-2 p-3 bg-gray-800/50 rounded-lg border border-gray-700/50">
                <p className="text-sm text-gray-300">
                  <span className="text-gray-400">道具名稱:</span> <span className="font-semibold text-blue-400">{selectedProp.propsName}</span>
                </p>
                <p className="text-sm text-gray-300 mt-1">
                  <span className="text-gray-400">貨幣類型:</span> <span className={selectedProp.currency === 'DIAMOND' ? 'text-purple-400' : 'text-yellow-400'}>{selectedProp.currency === 'DIAMOND' ? '鑽石' : '金幣'}</span>
                </p>
                <p className="text-sm text-gray-300 mt-1">
                  <span className="text-gray-400">價格:</span> <span className="text-green-400">{selectedProp.price}</span>
                </p>
              </div>
            )}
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
              disabled={!itemId || isLoading || availableProps.length === 0}
              className="px-5 py-2.5 bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-500 hover:to-blue-600 text-white rounded-lg transition-all duration-300 font-semibold border border-blue-500/30 hover:border-blue-400/50 shadow-lg disabled:opacity-50 disabled:cursor-not-allowed"
            >
              新增道具
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
