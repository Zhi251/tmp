'use client'

import { Ticket, Gem, Trash2, Search } from 'lucide-react';

interface RedemptionCode {
  code: string;
  diamond: number;
}

interface RedemptionTableProps {
  codes: RedemptionCode[];
  onDelete: (code: string) => void;
}

export default function RedemptionTable({ codes, onDelete }: RedemptionTableProps) {
  return (
    <div className="bg-gradient-to-br from-gray-800/50 via-gray-800/40 to-gray-700/50 rounded-xl shadow-xl border border-gray-700/50 overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="bg-gradient-to-r from-purple-900/50 via-purple-800/50 to-pink-900/50 border-b border-purple-500/30">
              <th className="px-6 py-5 text-left">
                <div className="flex items-center space-x-2.5">
                  <div className="p-2 bg-purple-500/20 rounded-lg ring-1 ring-purple-400/30">
                    <Ticket className="w-4 h-4 text-purple-300" />
                  </div>
                  <span className="text-sm font-bold text-purple-100 uppercase tracking-wider">序號</span>
                </div>
              </th>
              <th className="px-6 py-5 text-left">
                <div className="flex items-center space-x-2.5">
                  <div className="p-2 bg-purple-500/20 rounded-lg ring-1 ring-purple-400/30">
                    <Gem className="w-4 h-4 text-purple-300" />
                  </div>
                  <span className="text-sm font-bold text-purple-100 uppercase tracking-wider">鑽石數量</span>
                </div>
              </th>
              <th className="px-6 py-5 text-center">
                <span className="text-sm font-bold text-purple-100 uppercase tracking-wider">操作</span>
              </th>
            </tr>
          </thead>
          <tbody>
            {codes.length === 0 ? (
              <tr>
                <td colSpan={3} className="px-6 py-24 text-center">
                  <div className="flex flex-col items-center justify-center space-y-5">
                    <div className="relative">
                      <div className="absolute inset-0 bg-purple-500/20 blur-xl rounded-full"></div>
                      <div className="relative p-6 bg-gradient-to-br from-gray-800/80 to-gray-900/80 rounded-full border-2 border-gray-700/50 backdrop-blur-sm">
                        <Search className="w-14 h-14 text-gray-400" />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <p className="text-gray-200 text-xl font-bold">找不到符合的序號</p>
                      <p className="text-gray-400 text-sm">請嘗試使用不同的搜尋條件或新增序號</p>
                    </div>
                  </div>
                </td>
              </tr>
            ) : (
              codes.map((code) => (
                <tr
                  key={code.code}
                  className="border-b border-gray-700/30 last:border-b-0 hover:bg-gradient-to-r hover:from-purple-900/10 hover:via-transparent hover:to-pink-900/10 transition-all duration-200 group"
                >
                  {/* 序號 */}
                  <td className="px-6 py-5">
                    <code className="inline-flex items-center px-3.5 py-2 text-sm text-purple-300 bg-gray-800/60 rounded-lg font-mono border border-gray-700/50 shadow-sm group-hover:border-purple-500/40 group-hover:shadow-purple-500/10 transition-all duration-200">
                      {code.code}
                    </code>
                  </td>

                  {/* 鑽石數量 */}
                  <td className="px-6 py-5">
                    <div className="flex items-center space-x-2">
                      <Gem className="w-4 h-4 text-cyan-400" />
                      <span className="text-white font-semibold text-base">
                        {code.diamond.toLocaleString()}
                      </span>
                    </div>
                  </td>

                  {/* 操作 */}
                  <td className="px-6 py-5">
                    <div className="flex items-center justify-center space-x-2">
                      <button
                        onClick={() => onDelete(code.code)}
                        className="p-2.5 bg-gradient-to-r from-red-600/80 to-red-700/80 hover:from-red-500 hover:to-red-600 text-white rounded-lg transition-all duration-300 border border-red-500/30 hover:border-red-400/50 shadow-lg hover:shadow-red-500/40 group/btn"
                        title="刪除"
                      >
                        <Trash2 className="w-4 h-4 group-hover/btn:scale-110 transition-transform" />
                      </button>
                    </div>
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
