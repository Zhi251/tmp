'use client'

import { Map, Search, Download, Trash2, Copy, Check, FileText } from 'lucide-react';

interface MapData {
  id: string;
  mapname?: string;
}

interface MapTableProps {
  maps: MapData[];
  selectedMapIds: string[];
  copiedId: string | null;
  onSelectAll: () => void;
  onCheckboxChange: (mapId: string) => void;
  onCopyId: (id: string) => void;
  onDownload: (map: MapData) => void;
  onDelete: (map: MapData) => void;
}

export default function MapTable({
  maps,
  selectedMapIds,
  copiedId,
  onSelectAll,
  onCheckboxChange,
  onCopyId,
  onDownload,
  onDelete,
}: MapTableProps) {
  return (
    <div className="bg-gradient-to-br from-gray-900 via-gray-900 to-gray-800 rounded-2xl shadow-2xl border-2 border-gray-700/50 overflow-hidden backdrop-blur-sm">
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-gradient-to-r from-purple-900/40 via-purple-800/40 to-blue-900/40 backdrop-blur-md border-b-2 border-purple-500/40">
            <tr>
              <th className="px-6 py-6 text-center text-xs font-bold text-purple-200 uppercase tracking-wider w-16">
                <input
                  type="checkbox"
                  checked={maps.length > 0 && selectedMapIds.length === maps.length}
                  onChange={onSelectAll}
                  className="w-5 h-5 rounded border-2 border-purple-400 bg-gray-800 text-purple-600 focus:ring-2 focus:ring-purple-500 focus:ring-offset-0 cursor-pointer transition-all"
                />
              </th>
              <th className="px-8 py-6 text-center text-xs font-bold text-purple-200 uppercase tracking-wider">
                <div className="flex items-center justify-center space-x-2">
                  <div className="p-1.5 bg-purple-500/20 rounded-lg">
                    <Map className="w-4 h-4 text-purple-300" />
                  </div>
                  <span className="text-purple-100">地圖 ID</span>
                </div>
              </th>
              <th className="px-8 py-6 text-center text-xs font-bold text-purple-200 uppercase tracking-wider">
                <div className="flex items-center justify-center space-x-2">
                  <div className="p-1.5 bg-blue-500/20 rounded-lg">
                    <FileText className="w-4 h-4 text-blue-300" />
                  </div>
                  <span className="text-purple-100">地圖名稱</span>
                </div>
              </th>
              <th className="px-8 py-6 text-center text-xs font-bold text-purple-200 uppercase tracking-wider">
                <span className="text-purple-100">操作</span>
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-700/30">
            {maps.length === 0 ? (
              <tr>
                <td colSpan={4} className="px-6 py-20 text-center">
                  <div className="flex flex-col items-center justify-center space-y-4">
                    <div className="p-5 bg-gradient-to-br from-gray-800 to-gray-900 rounded-full border-2 border-gray-700/50">
                      <Search className="w-12 h-12 text-gray-500" />
                    </div>
                    <div>
                      <p className="text-gray-300 text-lg font-semibold">找不到符合的地圖</p>
                      <p className="text-gray-500 text-sm mt-2">請嘗試使用不同的搜尋條件</p>
                    </div>
                  </div>
                </td>
              </tr>
            ) : (
              maps.map((map, index) => (
                <tr
                  key={map.id}
                  className={`
                    hover:bg-gradient-to-r hover:from-purple-900/20 hover:via-purple-800/10 hover:to-blue-900/20
                    transition-all duration-300 group
                    ${index % 2 === 0 ? 'bg-gray-900/30' : 'bg-gray-800/20'}
                    ${selectedMapIds.includes(map.id) ? 'bg-purple-900/20' : ''}
                  `}
                >
                  <td className="px-6 py-6 text-center">
                    <input
                      type="checkbox"
                      checked={selectedMapIds.includes(map.id)}
                      onChange={() => onCheckboxChange(map.id)}
                      className="w-5 h-5 rounded border-2 border-purple-400 bg-gray-800 text-purple-600 focus:ring-2 focus:ring-purple-500 focus:ring-offset-0 cursor-pointer transition-all hover:border-purple-300"
                    />
                  </td>
                  <td className="px-8 py-6">
                    <div className="flex items-center justify-center space-x-3">
                      <code className="text-sm text-blue-300 bg-gradient-to-br from-gray-800 to-gray-900 px-4 py-2.5 rounded-xl font-mono border-2 border-gray-700 group-hover:border-purple-500/50 group-hover:shadow-lg group-hover:shadow-purple-500/10 transition-all duration-300 inline-block">
                        {map.id}
                      </code>
                      <button
                        onClick={() => onCopyId(map.id)}
                        className="opacity-0 group-hover:opacity-100 transition-all duration-300 p-2.5 hover:bg-gray-700/80 rounded-xl border border-transparent hover:border-gray-600"
                        title="複製 ID"
                      >
                        {copiedId === map.id ? (
                          <Check className="w-4 h-4 text-green-400" />
                        ) : (
                          <Copy className="w-4 h-4 text-gray-400 hover:text-white transition-colors" />
                        )}
                      </button>
                    </div>
                  </td>
                  <td className="px-8 py-6">
                    <div className="flex items-center justify-center">
                      <span className="text-sm text-gray-300 bg-gradient-to-br from-blue-900/30 to-purple-900/30 px-4 py-2.5 rounded-xl border border-blue-500/30 group-hover:border-blue-400/50 transition-all duration-300 font-medium">
                        {map.mapname || '未命名地圖'}
                      </span>
                    </div>
                  </td>
                  <td className="px-8 py-6">
                    <div className="flex items-center justify-center space-x-3">
                      <button
                        onClick={() => onDownload(map)}
                        className="group/btn flex items-center space-x-2 px-5 py-3 bg-gradient-to-r from-green-600 to-green-700 hover:from-green-500 hover:to-green-600 text-white rounded-xl transition-all duration-300 text-sm font-semibold shadow-lg shadow-green-900/30 hover:shadow-green-500/40 hover:scale-105 transform border border-green-500/30 hover:border-green-400/50"
                        title="下載地圖"
                      >
                        <Download className="w-4 h-4 group-hover/btn:animate-bounce" />
                        <span>下載</span>
                      </button>
                      <button
                        onClick={() => onDelete(map)}
                        className="group/btn flex items-center space-x-2 px-5 py-3 bg-gradient-to-r from-red-600 to-red-700 hover:from-red-500 hover:to-red-600 text-white rounded-xl transition-all duration-300 text-sm font-semibold shadow-lg shadow-red-900/30 hover:shadow-red-500/40 hover:scale-105 transform border border-red-500/30 hover:border-red-400/50"
                        title="刪除地圖"
                      >
                        <Trash2 className="w-4 h-4 group-hover/btn:animate-pulse" />
                        <span>刪除</span>
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* Table Footer */}
      {maps.length > 0 && (
        <div className="bg-gradient-to-r from-gray-800/50 to-gray-900/50 px-8 py-4 border-t-2 border-gray-700/30">
          <div className="flex items-center justify-between text-sm">
            <p className="text-gray-400">
              共 <span className="text-purple-400 font-semibold">{maps.length}</span> 個地圖
              {selectedMapIds.length > 0 && (
                <span className="ml-2">
                  | 已選擇 <span className="text-green-400 font-semibold">{selectedMapIds.length}</span> 個
                </span>
              )}
            </p>
            <p className="text-gray-500 text-xs">
              滑鼠移到地圖 ID 上可快速複製
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
