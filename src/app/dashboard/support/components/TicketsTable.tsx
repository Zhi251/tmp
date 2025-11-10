'use client'

import { Ticket, Calendar, User, Eye, Trash2, Search, CheckCircle2, Clock, XCircle, Copy, Check } from 'lucide-react';
import { useState } from 'react';

interface TicketData {
  id: string;
  userId: string;
  title: string;
  description: string;
  status: 'OPEN' | 'IN_PROGRESS' | 'CLOSE';
  createdDate: string;
  modifiedDate: string;
}

interface TicketsTableProps {
  tickets: TicketData[];
  onView: (ticket: TicketData) => void;
  onDelete: (id: string) => void;
}

const getStatusConfig = (status: string) => {
  switch (status) {
    case 'OPEN':
      return {
        icon: Clock,
        text: '開啟',
        bgColor: 'bg-yellow-500/20',
        textColor: 'text-yellow-300',
        borderColor: 'border-yellow-500/30',
        ringColor: 'ring-yellow-400/20'
      };
    case 'IN_PROGRESS':
      return {
        icon: Clock,
        text: '處理中',
        bgColor: 'bg-blue-500/20',
        textColor: 'text-blue-300',
        borderColor: 'border-blue-500/30',
        ringColor: 'ring-blue-400/20'
      };
    case 'CLOSE':
      return {
        icon: CheckCircle2,
        text: '已關閉',
        bgColor: 'bg-green-500/20',
        textColor: 'text-green-300',
        borderColor: 'border-green-500/30',
        ringColor: 'ring-green-400/20'
      };
    default:
      return {
        icon: XCircle,
        text: status,
        bgColor: 'bg-gray-500/20',
        textColor: 'text-gray-300',
        borderColor: 'border-gray-500/30',
        ringColor: 'ring-gray-400/20'
      };
  }
};

export default function TicketsTable({ tickets, onView, onDelete }: TicketsTableProps) {
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const handleCopyId = async (id: string) => {
    try {
      await navigator.clipboard.writeText(id);
      setCopiedId(id);
      setTimeout(() => setCopiedId(null), 2000);
    } catch (err) {
      console.error('Failed to copy:', err);
    }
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
                    <Ticket className="w-4 h-4 text-blue-300" />
                  </div>
                  <span className="text-sm font-bold text-blue-100 uppercase tracking-wider">工單 ID</span>
                </div>
              </th>
              <th className="px-6 py-5 text-left">
                <span className="text-sm font-bold text-blue-100 uppercase tracking-wider">標題</span>
              </th>
              <th className="px-6 py-5 text-left">
                <div className="flex items-center space-x-2.5">
                  <div className="p-2 bg-blue-500/20 rounded-lg ring-1 ring-blue-400/30">
                    <User className="w-4 h-4 text-blue-300" />
                  </div>
                  <span className="text-sm font-bold text-blue-100 uppercase tracking-wider">使用者 ID</span>
                </div>
              </th>
              <th className="px-6 py-5 text-left">
                <span className="text-sm font-bold text-blue-100 uppercase tracking-wider">狀態</span>
              </th>
              <th className="px-6 py-5 text-left">
                <div className="flex items-center space-x-2.5">
                  <div className="p-2 bg-blue-500/20 rounded-lg ring-1 ring-blue-400/30">
                    <Calendar className="w-4 h-4 text-blue-300" />
                  </div>
                  <span className="text-sm font-bold text-blue-100 uppercase tracking-wider">建立時間</span>
                </div>
              </th>
              <th className="px-6 py-5 text-center">
                <span className="text-sm font-bold text-blue-100 uppercase tracking-wider">操作</span>
              </th>
            </tr>
          </thead>
          <tbody>
            {tickets.length === 0 ? (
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
                      <p className="text-gray-200 text-xl font-bold">找不到符合的工單</p>
                      <p className="text-gray-400 text-sm">請嘗試使用不同的搜尋條件或篩選器</p>
                    </div>
                  </div>
                </td>
              </tr>
            ) : (
              tickets.map((ticket, index) => {
                const statusConfig = getStatusConfig(ticket.status);
                const StatusIcon = statusConfig.icon;

                return (
                  <tr
                    key={ticket.id}
                    className={`border-b border-gray-700/30 hover:bg-gradient-to-r hover:from-blue-900/20 hover:to-cyan-900/20 transition-all duration-200 ${
                      index % 2 === 0 ? 'bg-gray-800/20' : 'bg-gray-800/10'
                    }`}
                  >
                    <td className="px-6 py-5">
                      <div className="flex items-center space-x-2">
                        <div className="p-2 bg-blue-500/10 rounded-lg ring-1 ring-blue-400/20">
                          <Ticket className="w-4 h-4 text-blue-400" />
                        </div>
                        <div className="flex items-center space-x-2 bg-gray-700/40 px-3 py-1.5 rounded-lg border border-gray-600/30">
                          <span className="text-gray-200 font-mono text-sm">
                            {ticket.id.substring(0, 8)}...
                          </span>
                          <button
                            onClick={() => handleCopyId(ticket.id)}
                            className="p-1 hover:bg-gray-600/50 rounded transition-colors"
                            title="複製完整 ID"
                          >
                            {copiedId === ticket.id ? (
                              <Check className="w-3.5 h-3.5 text-green-400" />
                            ) : (
                              <Copy className="w-3.5 h-3.5 text-gray-400 hover:text-gray-200" />
                            )}
                          </button>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-5">
                      <div className="max-w-xs">
                        <p className="text-gray-100 font-medium truncate">{ticket.title}</p>
                        <p className="text-gray-400 text-sm truncate mt-1">{ticket.description}</p>
                      </div>
                    </td>
                    <td className="px-6 py-5">
                      <span className="text-gray-300 font-mono text-sm">{ticket.userId}</span>
                    </td>
                    <td className="px-6 py-5">
                      <div className={`inline-flex items-center space-x-2 px-3 py-2 rounded-lg border ${statusConfig.bgColor} ${statusConfig.borderColor} ring-1 ${statusConfig.ringColor}`}>
                        <StatusIcon className={`w-4 h-4 ${statusConfig.textColor}`} />
                        <span className={`text-sm font-semibold ${statusConfig.textColor}`}>
                          {statusConfig.text}
                        </span>
                      </div>
                    </td>
                    <td className="px-6 py-5">
                      <div className="flex items-center space-x-2 text-gray-300">
                        <Calendar className="w-4 h-4 text-gray-400" />
                        <span className="text-sm">{ticket.createdDate}</span>
                      </div>
                    </td>
                    <td className="px-6 py-5">
                      <div className="flex items-center justify-center space-x-2">
                        <button
                          onClick={() => onView(ticket)}
                          className="p-2.5 bg-blue-600/20 hover:bg-blue-500/30 text-blue-300 rounded-lg transition-all duration-200 border border-blue-500/30 hover:border-blue-400/50 hover:scale-110 transform shadow-lg hover:shadow-blue-500/20"
                          title="查看工單"
                        >
                          <Eye className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => onDelete(ticket.id)}
                          className="p-2.5 bg-red-600/20 hover:bg-red-500/30 text-red-300 rounded-lg transition-all duration-200 border border-red-500/30 hover:border-red-400/50 hover:scale-110 transform shadow-lg hover:shadow-red-500/20"
                          title="刪除工單"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
