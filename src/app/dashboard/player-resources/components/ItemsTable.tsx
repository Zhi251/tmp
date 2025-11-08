'use client'

import { useState } from 'react';
import { Package, Edit2, Check, X, Trash2 } from 'lucide-react';

interface PlayerItem {
  itemId: string;
  itemName: string;
  quantity: number;
}

interface ItemsTableProps {
  items: PlayerItem[];
  onUpdateQuantity: (itemId: string, newQuantity: number) => void;
  onDeleteItem: (itemId: string) => void;
}

export default function ItemsTable({ items, onUpdateQuantity, onDeleteItem }: ItemsTableProps) {
  const [editingItemId, setEditingItemId] = useState<string | null>(null);
  const [tempQuantity, setTempQuantity] = useState('');

  const handleEdit = (itemId: string, currentQuantity: number) => {
    setEditingItemId(itemId);
    setTempQuantity(currentQuantity.toString());
  };

  const handleSave = (itemId: string) => {
    const value = parseInt(tempQuantity);
    if (!isNaN(value) && value >= 0) {
      onUpdateQuantity(itemId, value);
      setEditingItemId(null);
    }
  };

  const handleCancel = () => {
    setEditingItemId(null);
    setTempQuantity('');
  };

  return (
    <div className="bg-gradient-to-br from-gray-800 to-gray-900 rounded-xl p-6 border-2 border-gray-700 shadow-lg">
      <h3 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
        <Package className="w-5 h-5" />
        擁有道具
      </h3>

      {items.length === 0 ? (
        <div className="text-center py-12 text-gray-400">
          <Package className="w-12 h-12 mx-auto mb-3 opacity-50" />
          <p>此玩家尚未擁有任何道具</p>
        </div>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-700">
                <th className="text-left py-3 px-4 text-gray-400 font-semibold text-sm">道具 ID</th>
                <th className="text-left py-3 px-4 text-gray-400 font-semibold text-sm">道具名稱</th>
                <th className="text-left py-3 px-4 text-gray-400 font-semibold text-sm">數量</th>
                <th className="text-right py-3 px-4 text-gray-400 font-semibold text-sm">操作</th>
              </tr>
            </thead>
            <tbody>
              {items.map((item) => (
                <tr key={item.itemId} className="border-b border-gray-800 hover:bg-gray-800/50 transition-colors">
                  <td className="py-4 px-4">
                    <span className="text-blue-400 font-mono text-sm">{item.itemId}</span>
                  </td>
                  <td className="py-4 px-4">
                    <span className="text-white font-medium">{item.itemName}</span>
                  </td>
                  <td className="py-4 px-4">
                    {editingItemId === item.itemId ? (
                      <div className="flex items-center gap-2 max-w-xs">
                        <input
                          type="number"
                          value={tempQuantity}
                          onChange={(e) => setTempQuantity(e.target.value)}
                          className="flex-1 bg-gray-900 text-white px-3 py-2 rounded border border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/50"
                          min="0"
                          autoFocus
                        />
                        <button
                          onClick={() => handleSave(item.itemId)}
                          className="p-2 bg-green-600 hover:bg-green-500 text-white rounded transition-colors"
                          title="儲存"
                        >
                          <Check className="w-4 h-4" />
                        </button>
                        <button
                          onClick={handleCancel}
                          className="p-2 bg-red-600 hover:bg-red-500 text-white rounded transition-colors"
                          title="取消"
                        >
                          <X className="w-4 h-4" />
                        </button>
                      </div>
                    ) : (
                      <span className="text-white font-semibold">{item.quantity}</span>
                    )}
                  </td>
                  <td className="py-4 px-4">
                    <div className="flex items-center justify-end gap-2">
                      {editingItemId !== item.itemId && (
                        <>
                          <button
                            onClick={() => handleEdit(item.itemId, item.quantity)}
                            className="p-2 bg-blue-600 hover:bg-blue-500 text-white rounded transition-colors"
                            title="編輯數量"
                          >
                            <Edit2 className="w-4 h-4" />
                          </button>
                          <button
                            onClick={() => onDeleteItem(item.itemId)}
                            className="p-2 bg-red-600 hover:bg-red-500 text-white rounded transition-colors"
                            title="刪除道具"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

