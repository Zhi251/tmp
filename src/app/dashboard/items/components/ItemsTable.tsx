'use client'

import { useState } from 'react';
import { Package, Search, FileText, Calendar, Trash2, Check, X, CheckCircle, XCircle, Edit2 } from 'lucide-react';

interface Item {
  id: string;
  name: string;
  description: string;
  status: '已上架' | '未上架';
  updatedAt: string;
}

interface ItemsTableProps {
  items: Item[];
  onUpdateItem: (id: string, name: string, description: string) => void;
  onDeleteItem: (id: string) => void;
}

export default function ItemsTable({ items, onUpdateItem, onDeleteItem }: ItemsTableProps) {
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editName, setEditName] = useState('');
  const [editDescription, setEditDescription] = useState('');

  const handleStartEdit = (item: Item) => {
    setEditingId(item.id);
    setEditName(item.name);
    setEditDescription(item.description);
  };

  const handleSave = (id: string) => {
    if (editName.trim()) {
      onUpdateItem(id, editName.trim(), editDescription.trim());
      setEditingId(null);
    }
  };

  const handleCancel = () => {
    setEditingId(null);
    setEditName('');
    setEditDescription('');
  };

  return (
    <div className="bg-gradient-to-br from-gray-800/50 via-gray-800/40 to-gray-700/50 rounded-xl shadow-xl border border-gray-700/50 overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="bg-gradient-to-r from-blue-900/50 via-blue-800/50 to-cyan-900/50 border-b border-blue-500/30">
              <th className="px-6 py-5 text-left">
                <div className="flex items-center space-x-2.5">
                  <div className="p-2 bg-blue-500/20 rounded-lg ring-1 ring-blue-400/30">
                    <Package className="w-4 h-4 text-blue-300" />
                  </div>
                  <span className="text-sm font-bold text-blue-100 uppercase tracking-wider">道具 ID</span>
                </div>
              </th>
              <th className="px-6 py-5 text-left">
                <div className="flex items-center space-x-2.5">
                  <div className="p-2 bg-blue-500/20 rounded-lg ring-1 ring-blue-400/30">
                    <FileText className="w-4 h-4 text-blue-300" />
                  </div>
                  <span className="text-sm font-bold text-blue-100 uppercase tracking-wider">名稱</span>
                </div>
              </th>
              <th className="px-6 py-5 text-left">
                <span className="text-sm font-bold text-blue-100 uppercase tracking-wider">描述</span>
              </th>
              <th className="px-6 py-5 text-center">
                <span className="text-sm font-bold text-blue-100 uppercase tracking-wider">狀態</span>
              </th>
              <th className="px-6 py-5 text-left">
                <div className="flex items-center space-x-2.5">
                  <div className="p-2 bg-blue-500/20 rounded-lg ring-1 ring-blue-400/30">
                    <Calendar className="w-4 h-4 text-blue-300" />
                  </div>
                  <span className="text-sm font-bold text-blue-100 uppercase tracking-wider">修改時間</span>
                </div>
              </th>
              <th className="px-6 py-5 text-center">
                <span className="text-sm font-bold text-blue-100 uppercase tracking-wider">操作</span>
              </th>
            </tr>
          </thead>
          <tbody>
            {items.length === 0 ? (
              <tr>
                <td colSpan={6} className="px-6 py-24 text-center">
                  <div className="flex flex-col items-center justify-center space-y-5">
                    <div className="relative">
                      <div className="absolute inset-0 bg-blue-500/20 blur-xl rounded-full"></div>
                      <div className="relative p-6 bg-gradient-to-br from-gray-800/80 to-gray-900/80 rounded-full border-2 border-gray-700/50 backdrop-blur-sm">
                        <Search className="w-14 h-14 text-gray-400" />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <p className="text-gray-200 text-xl font-bold">找不到符合的道具</p>
                      <p className="text-gray-400 text-sm">請嘗試使用不同的搜尋條件或創建新道具</p>
                    </div>
                  </div>
                </td>
              </tr>
            ) : (
              items.map((item, index) => (
                <tr
                  key={item.id}
                  className={`
                    border-b border-gray-700/30 last:border-b-0
                    transition-all duration-200
                    ${editingId === item.id 
                      ? 'bg-blue-900/20 shadow-lg shadow-blue-500/10' 
                      : 'hover:bg-gradient-to-r hover:from-blue-900/10 hover:via-transparent hover:to-cyan-900/10'
                    }
                    group
                  `}
                >
                  <td className="px-6 py-5">
                    <code className="inline-flex items-center px-3.5 py-2 text-sm text-blue-300 bg-gray-800/60 rounded-lg font-mono border border-gray-700/50 shadow-sm group-hover:border-blue-500/40 group-hover:shadow-blue-500/10 transition-all duration-200">
                      {item.id}
                    </code>
                  </td>
                  <td className="px-6 py-5">
                    {editingId === item.id ? (
                      <input
                        type="text"
                        value={editName}
                        onChange={(e) => setEditName(e.target.value)}
                        className="w-full bg-gray-800/80 text-white border border-blue-500/50 rounded-lg px-3.5 py-2.5 focus:ring-2 focus:ring-blue-500/30 focus:border-blue-400 outline-none transition-all shadow-lg shadow-blue-500/20"
                        autoFocus
                      />
                    ) : (
                      <div className="flex items-center space-x-2 group/edit cursor-pointer" onClick={() => handleStartEdit(item)}>
                        <span className="text-white font-semibold text-base group-hover/edit:text-blue-300 transition-colors">
                          {item.name}
                        </span>
                        <Edit2 className="w-3.5 h-3.5 text-gray-500 opacity-0 group-hover/edit:opacity-100 transition-all" />
                      </div>
                    )}
                  </td>
                  <td className="px-6 py-5">
                    {editingId === item.id ? (
                      <textarea
                        value={editDescription}
                        onChange={(e) => setEditDescription(e.target.value)}
                        rows={2}
                        className="w-full bg-gray-800/80 text-white border border-blue-500/50 rounded-lg px-3.5 py-2.5 focus:ring-2 focus:ring-blue-500/30 focus:border-blue-400 outline-none transition-all resize-none shadow-lg shadow-blue-500/20"
                      />
                    ) : (
                      <div className="flex items-start space-x-2 group/edit cursor-pointer" onClick={() => handleStartEdit(item)}>
                        <span className="text-gray-300 text-sm leading-relaxed group-hover/edit:text-blue-300 transition-colors">
                          {item.description || <span className="text-gray-500 italic">無描述</span>}
                        </span>
                        <Edit2 className="w-3.5 h-3.5 text-gray-500 opacity-0 group-hover/edit:opacity-100 transition-all mt-0.5" />
                      </div>
                    )}
                  </td>
                  <td className="px-6 py-5">
                    <div className="flex items-center justify-center">
                      {item.status === '已上架' ? (
                        <span className="inline-flex items-center space-x-2 px-3.5 py-2 bg-gradient-to-r from-green-500/20 to-emerald-500/20 text-green-300 rounded-xl border border-green-500/40 text-sm font-bold shadow-lg shadow-green-500/10 ring-1 ring-green-400/20">
                          <CheckCircle className="w-4 h-4" />
                          <span>已上架</span>
                        </span>
                      ) : (
                        <span className="inline-flex items-center space-x-2 px-3.5 py-2 bg-gradient-to-r from-gray-500/20 to-slate-500/20 text-gray-300 rounded-xl border border-gray-500/40 text-sm font-bold shadow-lg shadow-gray-500/10 ring-1 ring-gray-400/20">
                          <XCircle className="w-4 h-4" />
                          <span>未上架</span>
                        </span>
                      )}
                    </div>
                  </td>
                  <td className="px-6 py-5">
                    <div className="flex items-center space-x-2">
                      <Calendar className="w-4 h-4 text-gray-500" />
                      <span className="text-gray-400 text-sm font-medium">
                        {item.updatedAt}
                      </span>
                    </div>
                  </td>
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
                          onClick={() => onDeleteItem(item.id)}
                          className="p-2.5 bg-gradient-to-r from-red-600 to-red-700 hover:from-red-500 hover:to-red-600 text-white rounded-xl transition-all duration-300 shadow-lg shadow-red-900/40 hover:shadow-red-500/50 hover:scale-105 ring-1 ring-red-400/30"
                          title="刪除"
                        >
                          <Trash2 className="w-4 h-4" />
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
