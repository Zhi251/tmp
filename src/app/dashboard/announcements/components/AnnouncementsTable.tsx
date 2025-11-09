'use client'

import { Megaphone, Calendar, User, Eye, Trash2, Search } from 'lucide-react';

interface Announcement {
  id: string;
  title: string;
  content: string;
  createdDate: string;
  modifiedDate: string;
  publisherId: string;
}

interface AnnouncementsTableProps {
  announcements: Announcement[];
  onView: (announcement: Announcement) => void;
  onDelete: (id: string) => void;
}

export default function AnnouncementsTable({ announcements, onView, onDelete }: AnnouncementsTableProps) {
  return (
    <div className="bg-gradient-to-br from-gray-800/50 via-gray-800/40 to-gray-700/50 rounded-xl shadow-xl border border-gray-700/50 overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="bg-gradient-to-r from-indigo-900/50 via-indigo-800/50 to-purple-900/50 border-b border-indigo-500/30">
              <th className="px-6 py-5 text-left">
                <div className="flex items-center space-x-2.5">
                  <div className="p-2 bg-indigo-500/20 rounded-lg ring-1 ring-indigo-400/30">
                    <Megaphone className="w-4 h-4 text-indigo-300" />
                  </div>
                  <span className="text-sm font-bold text-indigo-100 uppercase tracking-wider">公告 ID</span>
                </div>
              </th>
              <th className="px-6 py-5 text-left">
                <span className="text-sm font-bold text-indigo-100 uppercase tracking-wider">標題</span>
              </th>
              <th className="px-6 py-5 text-left">
                <div className="flex items-center space-x-2.5">
                  <div className="p-2 bg-indigo-500/20 rounded-lg ring-1 ring-indigo-400/30">
                    <Calendar className="w-4 h-4 text-indigo-300" />
                  </div>
                  <span className="text-sm font-bold text-indigo-100 uppercase tracking-wider">創建時間</span>
                </div>
              </th>
              <th className="px-6 py-5 text-left">
                <div className="flex items-center space-x-2.5">
                  <div className="p-2 bg-indigo-500/20 rounded-lg ring-1 ring-indigo-400/30">
                    <Calendar className="w-4 h-4 text-indigo-300" />
                  </div>
                  <span className="text-sm font-bold text-indigo-100 uppercase tracking-wider">修改時間</span>
                </div>
              </th>
              <th className="px-6 py-5 text-left">
                <div className="flex items-center space-x-2.5">
                  <div className="p-2 bg-indigo-500/20 rounded-lg ring-1 ring-indigo-400/30">
                    <User className="w-4 h-4 text-indigo-300" />
                  </div>
                  <span className="text-sm font-bold text-indigo-100 uppercase tracking-wider">發布人 ID</span>
                </div>
              </th>
              <th className="px-6 py-5 text-center">
                <span className="text-sm font-bold text-indigo-100 uppercase tracking-wider">操作</span>
              </th>
            </tr>
          </thead>
          <tbody>
            {announcements.length === 0 ? (
              <tr>
                <td colSpan={6} className="px-6 py-24 text-center">
                  <div className="flex flex-col items-center justify-center space-y-5">
                    <div className="relative">
                      <div className="absolute inset-0 bg-indigo-500/20 blur-xl rounded-full"></div>
                      <div className="relative p-6 bg-gradient-to-br from-gray-800/80 to-gray-900/80 rounded-full border-2 border-gray-700/50 backdrop-blur-sm">
                        <Search className="w-14 h-14 text-gray-400" />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <p className="text-gray-200 text-xl font-bold">找不到符合的公告</p>
                      <p className="text-gray-400 text-sm">請嘗試使用不同的搜尋條件或新增公告</p>
                    </div>
                  </div>
                </td>
              </tr>
            ) : (
              announcements.map((announcement) => (
                <tr
                  key={announcement.id}
                  className="border-b border-gray-700/30 last:border-b-0 hover:bg-gradient-to-r hover:from-indigo-900/10 hover:via-transparent hover:to-purple-900/10 transition-all duration-200 group"
                >
                  <td className="px-6 py-5">
                    <code className="inline-flex items-center px-3.5 py-2 text-sm text-indigo-300 bg-gray-800/60 rounded-lg font-mono border border-gray-700/50 shadow-sm group-hover:border-indigo-500/40 group-hover:shadow-indigo-500/10 transition-all duration-200">
                      {announcement.id}
                    </code>
                  </td>
                  <td className="px-6 py-5">
                    <span className="text-white font-semibold text-base line-clamp-2">
                      {announcement.title}
                    </span>
                  </td>
                  <td className="px-6 py-5">
                    <span className="text-gray-300 text-sm">
                      {announcement.createdDate}
                    </span>
                  </td>
                  <td className="px-6 py-5">
                    <span className="text-gray-300 text-sm">
                      {announcement.modifiedDate}
                    </span>
                  </td>
                  <td className="px-6 py-5">
                    <code className="inline-flex items-center px-3 py-1.5 text-xs text-green-300 bg-gray-800/60 rounded font-mono border border-gray-700/50">
                      {announcement.publisherId}
                    </code>
                  </td>
                  <td className="px-6 py-5">
                    <div className="flex items-center justify-center space-x-2">
                      <button
                        onClick={() => onView(announcement)}
                        className="p-2 bg-blue-600/20 hover:bg-blue-600/30 text-blue-300 rounded-lg transition-all duration-200 border border-blue-500/30 hover:border-blue-400/50 hover:scale-110 transform group/btn"
                        title="查看詳情"
                      >
                        <Eye className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => onDelete(announcement.id)}
                        className="p-2 bg-red-600/20 hover:bg-red-600/30 text-red-300 rounded-lg transition-all duration-200 border border-red-500/30 hover:border-red-400/50 hover:scale-110 transform group/btn"
                        title="刪除"
                      >
                        <Trash2 className="w-4 h-4" />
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
