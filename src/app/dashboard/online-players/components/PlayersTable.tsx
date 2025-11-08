'use client'

import PlayerTableRow from './PlayerTableRow';
import EmptyState from './EmptyState';

interface Player {
  id: string;
  name: string;
  level: number;
}

interface PlayersTableProps {
  players: Player[];
  hasSearchQuery: boolean;
  onForceOffline: (playerId: string) => void;
  onClearSearch: () => void;
}

export default function PlayersTable({
  players,
  hasSearchQuery,
  onForceOffline,
  onClearSearch,
}: PlayersTableProps) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full">
        <thead>
          <tr className="bg-gray-800/50">
            <th className="px-6 py-4 text-center text-xs font-semibold text-gray-400 uppercase tracking-wider">
              玩家 ID
            </th>
            <th className="px-6 py-4 text-center text-xs font-semibold text-gray-400 uppercase tracking-wider">
              玩家名稱
            </th>
            <th className="px-6 py-4 text-center text-xs font-semibold text-gray-400 uppercase tracking-wider">
              等級
            </th>
            <th className="px-6 py-4 text-center text-xs font-semibold text-gray-400 uppercase tracking-wider">
              操作
            </th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-800">
          {players.length === 0 ? (
            <tr>
              <td colSpan={4} className="px-6 py-12 text-center">
                <EmptyState
                  hasSearchQuery={hasSearchQuery}
                  onClearSearch={onClearSearch}
                />
              </td>
            </tr>
          ) : (
            players.map((player) => (
              <PlayerTableRow
                key={player.id}
                player={player}
                onForceOffline={onForceOffline}
              />
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}
