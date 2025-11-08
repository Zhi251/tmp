'use client'

import { useState } from 'react';
import { Package, Search, Check, X, Edit2, Coins, Gem } from 'lucide-react';

interface ShopItem {
  id: string;
  name: string;
  currencyType: '鑽石' | '金幣';
  price: number;
  status: '上架' | '下架';
}

interface ShopTableProps {
  items: ShopItem[];
  onUpdateItem: (id: string, name: string, currencyType: '鑽石' | '金幣', price: number) => void;
  onToggleStatus: (id: string) => void;
}

export default function ShopTable({ items, onUpdateItem, onToggleStatus }: ShopTableProps) {
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editName, setEditName] = useState('');
  const [editCurrencyType, setEditCurrencyType] = useState<'鑽石' | '金幣'>('金幣');
  const [editPrice, setEditPrice] = useState<number>(0);

  const handleStartEdit = (item: ShopItem) => {
    setEditingId(item.id);
    setEditName(item.name);
    setEditCurrencyType(item.currencyType);
    setEditPrice(item.price);
  };

  const handleSave = (id: string) => {
    if (editName.trim() && editPrice > 0) {
      onUpdateItem(id, editName.trim(), editCurrencyType, editPrice);
      setEditingId(null);
    }
  };

  const handleCancel = () => {
    setEditingId(null);
    setEditName('');
    setEditCurrencyType('金幣');
    setEditPrice(0);
  };

  return (
    <div className="bg-gradient-to-br from-gray-800/50 via-gray-800/40 to-gray-700/50 rounded-xl shadow-xl border border-gray-700/50 overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="bg-gradient-to-r from-purple-900/50 via-purple-800/50 to-pink-900/50 border-b border-purple-500/30">
              <th className="px-6 py-5 text-left">
                <div className="flex items-center space-x-2.5">
                  <div className="p-2 bg-purple-500/20 rounded-lg ring-1 ring-purple-400/30">
                    <Package className="w-4 h-4 text-purple-300" />
                  </div>
                  <span className="text-sm font-bold text-purple-100 uppercase tracking-wider">道具 ID</span>
                </div>
              </th>
              <th className="px-6 py-5 text-left">
                <span className="text-sm font-bold text-purple-100 uppercase tracking-wider">名稱</span>
              </th>
              <th className="px-6 py-5 text-left">
                <div className="flex items-center space-x-2.5">
                  <div className="p-2 bg-purple-500/20 rounded-lg ring-1 ring-purple-400/30">
                    <Coins className="w-4 h-4 text-purple-300" />
                  </div>
                  <span className="text-sm font-bold text-purple-100 uppercase tracking-wider">貨幣種類</span>
                </div>
              </th>
              <th className="px-6 py-5 text-left">
                <span className="text-sm font-bold text-purple-100 uppercase tracking-wider">價格</span>
              </th>
              <th className="px-6 py-5 text-center">
                <span className="text-sm font-bold text-purple-100 uppercase tracking-wider">狀態</span>
              </th>
              <th className="px-6 py-5 text-center">
                <span className="text-sm font-bold text-purple-100 uppercase tracking-wider">操作</span>
              </th>
            </tr>
          </thead>
          <tbody>
            {items.length === 0 ? (
              <tr>
                <td colSpan={6} className="px-6 py-24 text-center">
                  <div className="flex flex-col items-center justify-center space-y-5">
                    <div className="relative">
                      <div className="absolute inset-0 bg-purple-500/20 blur-xl rounded-full"></div>
                      <div className="relative p-6 bg-gradient-to-br from-gray-800/80 to-gray-900/80 rounded-full border-2 border-gray-700/50 backdrop-blur-sm">
                        <Search className="w-14 h-14 text-gray-400" />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <p className="text-gray-200 text-xl font-bold">找不到符合的商品</p>
                      <p className="text-gray-400 text-sm">請嘗試使用不同的搜尋條件</p>
                    </div>
                  </div>
                </td>
              </tr>
            ) : (
              items.map((item) => (
                <tr
                  key={item.id}
                  className={`
                    border-b border-gray-700/30 last:border-b-0
                    transition-all duration-200
                    ${editingId === item.id 
                      ? 'bg-purple-900/20 shadow-lg shadow-purple-500/10' 
                      : 'hover:bg-gradient-to-r hover:from-purple-900/10 hover:via-transparent hover:to-pink-900/10'
                    }
                    group
                  `}
                >
                  {/* 道具 ID */}
                  <td className="px-6 py-5">
                    <code className="inline-flex items-center px-3.5 py-2 text-sm text-purple-300 bg-gray-800/60 rounded-lg font-mono border border-gray-700/50 shadow-sm group-hover:border-purple-500/40 group-hover:shadow-purple-500/10 transition-all duration-200">
                      {item.id}
                    </code>
                  </td>

                  {/* 名稱 */}
                  <td className="px-6 py-5">
                    {editingId === item.id ? (
                      <input
                        type="text"
                        value={editName}
                        onChange={(e) => setEditName(e.target.value)}
                        className="w-full bg-gray-800/80 text-white border border-purple-500/50 rounded-lg px-3.5 py-2.5 focus:ring-2 focus:ring-purple-500/30 focus:border-purple-400 outline-none transition-all shadow-lg shadow-purple-500/20"
                        placeholder="商品名稱"
                      />
                    ) : (
                      <div className="flex items-center space-x-2 group/edit cursor-pointer" onClick={() => handleStartEdit(item)}>
                        <span className="text-white font-semibold text-base group-hover/edit:text-purple-300 transition-colors">
                          {item.name}
                        </span>
                        <Edit2 className="w-3.5 h-3.5 text-gray-500 opacity-0 group-hover/edit:opacity-100 transition-all" />
                      </div>
                    )}
                  </td>

                  {/* 貨幣種類 */}
                  <td className="px-6 py-5">
                    {editingId === item.id ? (
                      <select
                        value={editCurrencyType}
                        onChange={(e) => setEditCurrencyType(e.target.value as '鑽石' | '金幣')}
                        className="w-full bg-gray-800/80 text-white border border-purple-500/50 rounded-lg px-3.5 py-2.5 focus:ring-2 focus:ring-purple-500/30 focus:border-purple-400 outline-none transition-all shadow-lg shadow-purple-500/20"
                      >
                        <option value="金幣">金幣</option>
                        <option value="鑽石">鑽石</option>
                      </select>
                    ) : (
                      <div className="flex items-center space-x-2 group/edit cursor-pointer" onClick={() => handleStartEdit(item)}>
                        {item.currencyType === '鑽石' ? (
                          <>
                            <Gem className="w-4 h-4 text-cyan-400" />
                            <span className="text-cyan-300 font-semibold group-hover/edit:text-cyan-200 transition-colors">鑽石</span>
                          </>
                        ) : (
                          <>
                            <Coins className="w-4 h-4 text-yellow-400" />
                            <span className="text-yellow-300 font-semibold group-hover/edit:text-yellow-200 transition-colors">金幣</span>
                          </>
                        )}
                        <Edit2 className="w-3.5 h-3.5 text-gray-500 opacity-0 group-hover/edit:opacity-100 transition-all" />
                      </div>
                    )}
                  </td>

                  {/* 價格 */}
                  <td className="px-6 py-5">
                    {editingId === item.id ? (
                      <input
                        type="number"
                        min="0"
                        value={editPrice}
                        onChange={(e) => setEditPrice(Number(e.target.value))}
                        className="w-full bg-gray-800/80 text-white border border-purple-500/50 rounded-lg px-3.5 py-2.5 focus:ring-2 focus:ring-purple-500/30 focus:border-purple-400 outline-none transition-all shadow-lg shadow-purple-500/20"
                        placeholder="價格"
                      />
                    ) : (
                      <div className="flex items-center space-x-2 group/edit cursor-pointer" onClick={() => handleStartEdit(item)}>
                        <span className="text-white font-bold text-base group-hover/edit:text-purple-300 transition-colors">
                          {item.price.toLocaleString()}
                        </span>
                        <Edit2 className="w-3.5 h-3.5 text-gray-500 opacity-0 group-hover/edit:opacity-100 transition-all" />
                      </div>
                    )}
                  </td>

                  {/* 狀態 */}
                  <td className="px-6 py-5">
                    <div className="flex items-center justify-center">
                      {item.status === '上架' ? (
                        <span className="inline-flex items-center px-3.5 py-2 bg-gradient-to-r from-green-500/20 to-emerald-500/20 text-green-300 rounded-xl border border-green-500/40 text-sm font-bold shadow-lg shadow-green-500/10 ring-1 ring-green-400/20">
                          上架
                        </span>
                      ) : (
                        <span className="inline-flex items-center px-3.5 py-2 bg-gradient-to-r from-gray-500/20 to-slate-500/20 text-gray-300 rounded-xl border border-gray-500/40 text-sm font-bold shadow-lg shadow-gray-500/10 ring-1 ring-gray-400/20">
                          下架
                        </span>
                      )}
                    </div>
                  </td>

                  {/* 操作 */}
                  <td className="px-6 py-5">
                    {editingId === item.id ? (
                      <div className="flex items-center justify-center space-x-2">
                        <button
                          onClick={() => handleSave(item.id)}
                          className="group/btn p-2.5 bg-gradient-to-r from-green-600 to-green-700 hover:from-green-500 hover:to-green-600 text-white rounded-xl transition-all duration-300 shadow-lg shadow-green-900/40 hover:shadow-green-500/50 hover:scale-105 ring-1 ring-green-400/30"
                          title="儲存"
                        >
                          <Check className="w-4 h-4" />
                        </button>
                        <button
                          onClick={handleCancel}
                          className="p-2.5 bg-gradient-to-r from-gray-600 to-gray-700 hover:from-gray-500 hover:to-gray-600 text-white rounded-xl transition-all duration-300 shadow-lg hover:shadow-gray-500/30 hover:scale-105 ring-1 ring-gray-400/30"
                          title="取消"
                        >
                          <X className="w-4 h-4" />
                        </button>
                      </div>
                    ) : (
                      <div className="flex items-center justify-center">
                        <button
                          onClick={() => onToggleStatus(item.id)}
                          className={`px-4 py-2 rounded-xl font-semibold text-sm transition-all duration-300 shadow-lg hover:scale-105 ${
                            item.status === '上架'
                              ? 'bg-gradient-to-r from-orange-600 to-red-600 hover:from-orange-500 hover:to-red-500 text-white shadow-orange-900/40 hover:shadow-orange-500/50 ring-1 ring-orange-400/30'
                              : 'bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-500 hover:to-emerald-500 text-white shadow-green-900/40 hover:shadow-green-500/50 ring-1 ring-green-400/30'
                          }`}
                        >
                          {item.status === '上架' ? '下架' : '上架'}
                        </button>
                      </div>
                    )}
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
