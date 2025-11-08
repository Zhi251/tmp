import { User, Mail, Shield, ShieldAlert, TrendingUp } from 'lucide-react';

interface PlayerInfoProps {
  playerId: string;
  playerName: string;
  email: string;
  status: 'normal' | 'banned';
  level: number;
  banRecords: number;
}

export default function PlayerInfo({ playerId, playerName, email, status, level, banRecords }: PlayerInfoProps) {
  return (
    <div className="bg-gradient-to-br from-gray-800 to-gray-900 rounded-xl p-6 border-2 border-gray-700 shadow-lg">
      <h3 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
        <User className="w-5 h-5" />
        玩家資訊
      </h3>

      <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
        <div className="bg-gray-900/50 rounded-lg p-4 border border-gray-700">
          <div className="flex items-center gap-2 text-gray-400 text-sm mb-1">
            <User className="w-4 h-4" />
            玩家 ID
          </div>
          <div className="text-white font-semibold">{playerId}</div>
        </div>

        <div className="bg-gray-900/50 rounded-lg p-4 border border-gray-700">
          <div className="flex items-center gap-2 text-gray-400 text-sm mb-1">
            <User className="w-4 h-4" />
            玩家名稱
          </div>
          <div className="text-white font-semibold">{playerName}</div>
        </div>

        <div className="bg-gray-900/50 rounded-lg p-4 border border-gray-700">
          <div className="flex items-center gap-2 text-gray-400 text-sm mb-1">
            <Mail className="w-4 h-4" />
            Email
          </div>
          <div className="text-white font-semibold text-sm">{email}</div>
        </div>

        <div className="bg-gray-900/50 rounded-lg p-4 border border-gray-700">
          <div className="flex items-center gap-2 text-gray-400 text-sm mb-1">
            {status === 'normal' ? <Shield className="w-4 h-4" /> : <ShieldAlert className="w-4 h-4" />}
            狀態
          </div>
          <div className={`font-semibold ${status === 'normal' ? 'text-green-400' : 'text-red-400'}`}>
            {status === 'normal' ? '正常' : '封禁'}
          </div>
        </div>

        <div className="bg-gray-900/50 rounded-lg p-4 border border-gray-700">
          <div className="flex items-center gap-2 text-gray-400 text-sm mb-1">
            <TrendingUp className="w-4 h-4" />
            等級
          </div>
          <div className="text-white font-semibold">{level}</div>
        </div>

        <div className="bg-gray-900/50 rounded-lg p-4 border border-gray-700">
          <div className="flex items-center gap-2 text-gray-400 text-sm mb-1">
            <ShieldAlert className="w-4 h-4" />
            封禁紀錄
          </div>
          <div className={`font-semibold ${banRecords > 0 ? 'text-yellow-400' : 'text-green-400'}`}>
            {banRecords} 次
          </div>
        </div>
      </div>
    </div>
  );
}

