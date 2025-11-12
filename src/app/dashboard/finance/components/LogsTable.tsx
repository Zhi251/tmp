'use client'

import { User, Globe, Calendar, Activity, CheckCircle, XCircle, Code, FileCode, AlertCircle } from 'lucide-react';

interface LogEntry {
  id: string;
  username: string;
  role: string;
  method: string;
  path: string;
  action: string;
  params: string;
  ipAddress: string;
  status: string;
  errorMessage: string | null;
  createdDate: string;
}

interface LogsTableProps {
  logs: LogEntry[];
}

export default function LogsTable({ logs }: LogsTableProps) {
  const getMethodColor = (method: string) => {
    switch (method) {
      case 'GET':
        return 'bg-green-500/20 text-green-300 border-green-500/30';
      case 'POST':
        return 'bg-blue-500/20 text-blue-300 border-blue-500/30';
      case 'PUT':
        return 'bg-yellow-500/20 text-yellow-300 border-yellow-500/30';
      case 'DELETE':
        return 'bg-red-500/20 text-red-300 border-red-500/30';
      default:
        return 'bg-gray-500/20 text-gray-300 border-gray-500/30';
    }
  };

  const getRoleColor = (role: string) => {
    switch (role) {
      case 'ADMIN':
        return 'bg-purple-500/20 text-purple-300 border-purple-500/30';
      case 'USER':
        return 'bg-blue-500/20 text-blue-300 border-blue-500/30';
      case 'GUEST':
        return 'bg-gray-500/20 text-gray-300 border-gray-500/30';
      default:
        return 'bg-gray-500/20 text-gray-300 border-gray-500/30';
    }
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleString('zh-TW', {
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: false
    });
  };

  return (
    <div className="bg-gradient-to-br from-gray-800/50 via-gray-800/40 to-gray-700/50 rounded-xl shadow-xl border border-gray-700/50 overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="bg-gradient-to-r from-blue-900/50 via-cyan-800/50 to-blue-900/50 border-b border-blue-500/30">
              <th className="px-6 py-5 text-left">
                <div className="flex items-center space-x-2.5">
                  <div className="p-2 bg-blue-500/20 rounded-lg ring-1 ring-blue-400/30">
                    <Activity className="w-4 h-4 text-blue-300" />
                  </div>
                  <span className="text-sm font-bold text-blue-100 uppercase tracking-wider">狀態</span>
                </div>
              </th>
              <th className="px-6 py-5 text-left">
                <div className="flex items-center space-x-2.5">
                  <div className="p-2 bg-blue-500/20 rounded-lg ring-1 ring-blue-400/30">
                    <User className="w-4 h-4 text-blue-300" />
                  </div>
                  <span className="text-sm font-bold text-blue-100 uppercase tracking-wider">使用者</span>
                </div>
              </th>
              <th className="px-6 py-5 text-left">
                <div className="flex items-center space-x-2.5">
                  <div className="p-2 bg-blue-500/20 rounded-lg ring-1 ring-blue-400/30">
                    <Code className="w-4 h-4 text-blue-300" />
                  </div>
                  <span className="text-sm font-bold text-blue-100 uppercase tracking-wider">方法</span>
                </div>
              </th>
              <th className="px-6 py-5 text-left">
                <div className="flex items-center space-x-2.5">
                  <div className="p-2 bg-blue-500/20 rounded-lg ring-1 ring-blue-400/30">
                    <FileCode className="w-4 h-4 text-blue-300" />
                  </div>
                  <span className="text-sm font-bold text-blue-100 uppercase tracking-wider">操作</span>
                </div>
              </th>
              <th className="px-6 py-5 text-left">
                <span className="text-sm font-bold text-blue-100 uppercase tracking-wider">路徑</span>
              </th>
              <th className="px-6 py-5 text-left">
                <div className="flex items-center space-x-2.5">
                  <div className="p-2 bg-blue-500/20 rounded-lg ring-1 ring-blue-400/30">
                    <Globe className="w-4 h-4 text-blue-300" />
                  </div>
                  <span className="text-sm font-bold text-blue-100 uppercase tracking-wider">IP 位址</span>
                </div>
              </th>
              <th className="px-6 py-5 text-left">
                <div className="flex items-center space-x-2.5">
                  <div className="p-2 bg-blue-500/20 rounded-lg ring-1 ring-blue-400/30">
                    <Calendar className="w-4 h-4 text-blue-300" />
                  </div>
                  <span className="text-sm font-bold text-blue-100 uppercase tracking-wider">時間</span>
                </div>
              </th>
            </tr>
          </thead>
          <tbody>
            {logs.length === 0 ? (
              <tr>
                <td colSpan={7} className="px-6 py-24 text-center">
                  <div className="flex flex-col items-center justify-center space-y-5">
                    <div className="relative">
                      <div className="absolute inset-0 bg-blue-500/20 blur-xl rounded-full"></div>
                      <div className="relative p-6 bg-gradient-to-br from-gray-800/80 to-gray-900/80 rounded-full border-2 border-gray-700/50 backdrop-blur-sm">
                        <FileCode className="w-14 h-14 text-gray-400" />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <p className="text-gray-200 text-xl font-bold">找不到日誌記錄</p>
                      <p className="text-gray-400 text-sm">請嘗試使用不同的搜尋條件</p>
                    </div>
                  </div>
                </td>
              </tr>
            ) : (
              logs.map((log) => (
                <tr
                  key={log.id}
                  className="border-b border-gray-700/30 last:border-b-0 hover:bg-gradient-to-r hover:from-blue-900/10 hover:via-transparent hover:to-cyan-900/10 transition-all duration-200 group"
                >
                  {/* Status */}
                  <td className="px-6 py-4">
                    <div className="flex items-center space-x-2">
                      {log.status === 'SUCCESS' ? (
                        <>
                          <CheckCircle className="w-5 h-5 text-green-400" />
                          <span className="text-green-300 font-medium text-sm">成功</span>
                        </>
                      ) : (
                        <>
                          <XCircle className="w-5 h-5 text-red-400" />
                          <span className="text-red-300 font-medium text-sm">失敗</span>
                        </>
                      )}
                    </div>
                    {log.errorMessage && (
                      <div className="mt-1 flex items-start space-x-1">
                        <AlertCircle className="w-3 h-3 text-orange-400 mt-0.5 flex-shrink-0" />
                        <span className="text-xs text-orange-300 line-clamp-2">{log.errorMessage}</span>
                      </div>
                    )}
                  </td>

                  {/* Username & Role */}
                  <td className="px-6 py-4">
                    <div className="flex flex-col space-y-1.5">
                      <span className="text-white font-semibold text-sm">
                        {log.username}
                      </span>
                      <span className={`inline-flex items-center px-2.5 py-1 text-xs font-semibold rounded-md border w-fit ${getRoleColor(log.role)}`}>
                        {log.role}
                      </span>
                    </div>
                  </td>

                  {/* Method */}
                  <td className="px-6 py-4">
                    <span className={`inline-flex items-center px-3 py-1.5 text-xs font-bold rounded-lg border ${getMethodColor(log.method)}`}>
                      {log.method}
                    </span>
                  </td>

                  {/* Action */}
                  <td className="px-6 py-4">
                    <span className="text-gray-200 font-medium text-sm">
                      {log.action}
                    </span>
                  </td>

                  {/* Path */}
                  <td className="px-6 py-4">
                    <code className="inline-flex items-center px-3 py-1.5 text-xs text-cyan-300 bg-gray-900/60 rounded-md font-mono border border-gray-700/50 group-hover:border-cyan-500/40 transition-all duration-200">
                      {log.path}
                    </code>
                  </td>

                  {/* IP Address */}
                  <td className="px-6 py-4">
                    <span className="text-gray-300 font-mono text-xs bg-gray-900/40 px-3 py-1.5 rounded-md border border-gray-700/30">
                      {log.ipAddress}
                    </span>
                  </td>

                  {/* Created Date */}
                  <td className="px-6 py-4">
                    <span className="text-gray-300 text-sm whitespace-nowrap">
                      {formatDate(log.createdDate)}
                    </span>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* Pagination info */}
      {logs.length > 0 && (
        <div className="px-6 py-4 bg-gray-900/30 border-t border-gray-700/30">
          <div className="flex items-center justify-between">
            <span className="text-sm text-gray-400">
              顯示 <span className="font-semibold text-white">{logs.length}</span> 筆記錄
            </span>
          </div>
        </div>
      )}
    </div>
  );
}

