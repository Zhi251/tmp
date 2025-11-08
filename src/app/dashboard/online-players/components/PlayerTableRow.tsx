'use client'

import { LogOut } from 'lucide-react';

interface Player {
  id: string;
  name: string;
  level: number;
}

interface PlayerTableRowProps {
  player: Player;
  onForceOffline: (playerId: string) => void;
}

export default function PlayerTableRow({
  player,
  onForceOffline,
}: PlayerTableRowProps) {
  return (
    <tr className="hover:bg-gray-800/30 transition-colors duration-150">
      <td className="px-6 py-4 whitespace-nowrap text-center">
        <span className="text-sm font-mono font-medium text-blue-400">
          {player.id}
        </span>
      </td>
      <td className="px-6 py-4 whitespace-nowrap text-center">
        <span className="text-sm font-medium text-white">
          {player.name}
        </span>
      </td>
      <td className="px-6 py-4 whitespace-nowrap text-center">
        <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-semibold bg-purple-600/20 text-purple-400 border border-purple-600/30">
          Lv. {player.level}
        </span>
      </td>
      <td className="px-6 py-4 whitespace-nowrap text-center">
        <button
          onClick={() => onForceOffline(player.id)}
          className="inline-flex items-center space-x-2 px-4 py-2 bg-red-600 hover:bg-red-700 text-white text-sm font-medium rounded-lg transition-colors duration-200 shadow-lg hover:shadow-red-600/50"
        >
          <LogOut className="w-4 h-4" />
          <span>強制離線</span>
        </button>
      </td>
    </tr>
  );
}

