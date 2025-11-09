'use client';

import { Shield, ShieldAlert, Clock, User, History } from 'lucide-react';

export interface BanLog {
  _id: string;
  log: string;
  type: string; // "BAN" or "UNBAN"
  handler: string;
  createdDate: string;
}

interface BanLogsTableProps {
  logs: BanLog[];
}

export default function BanLogsTable({ logs }: BanLogsTableProps) {
  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleString('zh-TW', {
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
    });
  };

  return (
    <div className="bg-gray-800 rounded-xl border border-gray-700 shadow-lg overflow-hidden">
      {/* Header */}
      <div className="bg-gradient-to-r from-gray-800 to-gray-900 px-6 py-4 border-b border-gray-700">
        <h3 className="text-xl font-bold text-white flex items-center gap-2">
          <History className="w-5 h-5 text-blue-400" />
          封禁/解封紀錄
          {logs.length > 0 && (
            <span className="ml-2 px-2 py-1 bg-blue-600/20 text-blue-400 text-sm rounded-full">
              {logs.length}
            </span>
          )}
        </h3>
      </div>

      {/* Content */}
      {logs.length === 0 ? (
        <div className="p-12 text-center">
          <div className="flex flex-col items-center gap-4">
            <div className="p-4 bg-gray-700/30 rounded-full">
              <Shield className="w-12 h-12 text-gray-600" />
            </div>
            <div>
              <p className="text-gray-400 text-lg font-medium">暫無封禁紀錄</p>
              <p className="text-gray-500 text-sm mt-1">該玩家目前沒有任何封禁或解封記錄</p>
            </div>
          </div>
        </div>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-900/50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">
                  類型
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">
                  原因
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">
                  處理人
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">
                  時間
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-700">
              {logs.map((log) => (
                <tr key={log._id} className="hover:bg-gray-700/30 transition-colors">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center gap-2">
                      {log.type === 'BAN' ? (
                        <>
                          <div className="p-1.5 bg-red-600/20 rounded-lg">
                            <ShieldAlert className="w-4 h-4 text-red-400" />
                          </div>
                          <span className="text-red-400 font-semibold">封禁</span>
                        </>
                      ) : (
                        <>
                          <div className="p-1.5 bg-green-600/20 rounded-lg">
                            <Shield className="w-4 h-4 text-green-400" />
                          </div>
                          <span className="text-green-400 font-semibold">解封</span>
                        </>
                      )}
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="text-gray-300 max-w-md line-clamp-2">{log.log}</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center gap-2 text-gray-300">
                      <User className="w-4 h-4 text-gray-400" />
                      <span className="text-sm">{log.handler}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center gap-2 text-gray-400 text-sm">
                      <Clock className="w-4 h-4" />
                      {formatDate(log.createdDate)}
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
