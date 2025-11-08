'use client'

import { Users, AlertTriangle } from 'lucide-react';

interface PageHeaderProps {
  totalPlayers: number;
  filteredCount: number;
  hasSearchQuery: boolean;
  onForceOfflineAll: () => void;
  canForceOffline: boolean;
}

export default function PageHeader({
  totalPlayers,
  filteredCount,
  hasSearchQuery,
  onForceOfflineAll,
  canForceOffline,
}: PageHeaderProps) {
  return (
    <div className="flex items-center justify-between mb-4">
      <div className="flex items-center space-x-3">
        <div className="p-2 bg-blue-600 rounded-lg">
          <Users className="w-6 h-6 text-white" />
        </div>
        <div>
          <h2 className="text-2xl font-bold text-white">在線玩家</h2>
          <p className="text-gray-400 text-sm">
            {hasSearchQuery ? `搜尋結果: ${filteredCount} 人` : `目前在線: ${totalPlayers} 人`}
          </p>
        </div>
      </div>
      <button
        onClick={onForceOfflineAll}
        className="inline-flex items-center space-x-2 px-5 py-2.5 bg-red-600 hover:bg-red-700 text-white font-semibold rounded-lg transition-colors duration-200 shadow-lg hover:shadow-red-600/50 disabled:opacity-50 disabled:cursor-not-allowed"
        disabled={!canForceOffline}
      >
        <AlertTriangle className="w-5 h-5" />
        <span>全部強制離線</span>
      </button>
    </div>
  );
}

