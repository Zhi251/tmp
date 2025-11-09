'use client'

import { User, Mail, Shield, ShieldAlert, TrendingUp, Ban, AlertCircle } from 'lucide-react';

interface PlayerInfoCardProps {
  playerId: string;
  playerName: string;
  email: string;
  status: 'ACTIVE' | 'INACTIVE';
  level: number;
  banCount: number;
  onBanClick: () => void;
  onUnbanClick: () => void;
}

export default function PlayerInfoCard({
  playerId,
  playerName,
  email,
  status,
  level,
  banCount,
  onBanClick,
  onUnbanClick
}: PlayerInfoCardProps) {
  const isBanned = status === 'INACTIVE';

  return (
    <div className="bg-gray-800 rounded-xl border border-gray-700 shadow-lg overflow-hidden">
      {/* Header */}
      <div className="bg-gradient-to-r from-gray-800 to-gray-900 px-6 py-4 border-b border-gray-700">
        <div className="flex items-center justify-between">
          <h3 className="text-xl font-bold text-white flex items-center gap-2">
            <User className="w-5 h-5 text-blue-400" />
            玩家資訊
          </h3>
          {isBanned ? (
            <button
              onClick={onUnbanClick}
              className="px-4 py-2 bg-green-600 hover:bg-green-700 text-white font-medium rounded-lg transition-all shadow-lg hover:shadow-xl flex items-center gap-2"
            >
              <Shield className="w-4 h-4" />
              解除封禁
            </button>
          ) : (
            <button
              onClick={onBanClick}
              className="px-4 py-2 bg-red-600 hover:bg-red-700 text-white font-medium rounded-lg transition-all shadow-lg hover:shadow-xl flex items-center gap-2"
            >
              <Ban className="w-4 h-4" />
              封禁玩家
            </button>
          )}
        </div>
      </div>

      {/* Content */}
      <div className="p-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {/* Player ID */}
          <div className="bg-gray-900/50 rounded-lg p-4 border border-gray-700/50">
            <div className="flex items-center gap-2 text-gray-400 text-sm mb-2">
              <User className="w-4 h-4" />
              <span>玩家 ID</span>
            </div>
            <div className="text-white font-semibold text-sm break-all">{playerId}</div>
          </div>

          {/* Player Name */}
          <div className="bg-gray-900/50 rounded-lg p-4 border border-gray-700/50">
            <div className="flex items-center gap-2 text-gray-400 text-sm mb-2">
              <User className="w-4 h-4" />
              <span>玩家名稱</span>
            </div>
            <div className="text-white font-semibold">{playerName}</div>
          </div>

          {/* Email */}
          <div className="bg-gray-900/50 rounded-lg p-4 border border-gray-700/50">
            <div className="flex items-center gap-2 text-gray-400 text-sm mb-2">
              <Mail className="w-4 h-4" />
              <span>Email</span>
            </div>
            <div className="text-white font-semibold text-sm break-all">{email}</div>
          </div>

          {/* Status */}
          <div className="bg-gray-900/50 rounded-lg p-4 border border-gray-700/50">
            <div className="flex items-center gap-2 text-gray-400 text-sm mb-2">
              {isBanned ? <ShieldAlert className="w-4 h-4" /> : <Shield className="w-4 h-4" />}
              <span>狀態</span>
            </div>
            <div className="flex items-center gap-2">
              {isBanned ? (
                <>
                  <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse"></div>
                  <span className="text-red-400 font-semibold">封禁中</span>
                </>
              ) : (
                <>
                  <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                  <span className="text-green-400 font-semibold">正常</span>
                </>
              )}
            </div>
          </div>

          {/* Level */}
          <div className="bg-gray-900/50 rounded-lg p-4 border border-gray-700/50">
            <div className="flex items-center gap-2 text-gray-400 text-sm mb-2">
              <TrendingUp className="w-4 h-4" />
              <span>等級</span>
            </div>
            <div className="text-white font-semibold text-2xl">{level}</div>
          </div>

          {/* Ban Count */}
          <div className="bg-gray-900/50 rounded-lg p-4 border border-gray-700/50">
            <div className="flex items-center gap-2 text-gray-400 text-sm mb-2">
              <AlertCircle className="w-4 h-4" />
              <span>封禁紀錄</span>
            </div>
            <div className="flex items-center gap-2">
              <span className={`font-semibold text-2xl ${banCount > 0 ? 'text-yellow-400' : 'text-green-400'}`}>
                {banCount}
              </span>
              <span className="text-gray-400 text-sm">次</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
