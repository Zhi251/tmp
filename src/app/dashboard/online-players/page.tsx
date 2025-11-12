'use client'

import { useState, useEffect } from 'react';
import ConfirmDialog from './components/alert';
import PageHeader from './components/PageHeader';
import SearchBar from './components/SearchBar';
import PlayersTable from './components/PlayersTable';
import { getOnlinePlayers, forcePlayerOffline, forceAllPlayersOffline, OnlinePlayer } from '@/lib/online_players';
import { expToLevel } from '@/lib/levelUtils';

interface Player {
  id: string;
  name: string;
  level: number;
}

interface DialogState {
  isOpen: boolean;
  title: string;
  message: string;
  onConfirm: () => void;
  type?: 'info' | 'danger';
}

export default function OnlinePlayers() {
  const [players, setPlayers] = useState<Player[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [searchId, setSearchId] = useState('');
  const [dialog, setDialog] = useState<DialogState>({
    isOpen: false,
    title: '',
    message: '',
    onConfirm: () => {},
  });

  // 獲取在線玩家列表
  const fetchOnlinePlayers = async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await getOnlinePlayers();

      if (response.statusCode === 1) {
        // 將 API 數據轉換為組件所需格式，並將經驗值轉換為等級
        const formattedPlayers: Player[] = response.data.data.map((player: OnlinePlayer) => ({
          id: player.id,
          name: player.username,
          level: expToLevel(player.exp),
        }));
        setPlayers(formattedPlayers);
      } else {
        setError('獲取在線玩家失敗');
      }
    } catch (err) {
      console.error('Failed to fetch online players:', err);
      setError('無法連接到服務器');
    } finally {
      setLoading(false);
    }
  };

  // 組件載入時獲取數據
  useEffect(() => {
    fetchOnlinePlayers();
  }, []);

  const handleForceOffline = (playerId: string) => {
    const player = players.find(p => p.id === playerId);
    setDialog({
      isOpen: true,
      title: '強制玩家離線',
      message: `確定要強制玩家 ${player?.name} (${playerId}) 離線嗎？`,
      onConfirm: async () => {
        try {
          const response = await forcePlayerOffline(playerId);
          if (response.statusCode === 1) {
            // 成功後重新獲取列表
            await fetchOnlinePlayers();
            console.log(`Successfully forced player ${playerId} offline`);
          } else {
            alert('強制離線失敗');
          }
        } catch (err) {
          console.error('Failed to force player offline:', err);
          alert('操作失敗，請稍後再試');
        }
      },
    });
  };

  const handleForceOfflineAll = () => {
    if (filteredPlayers.length === 0) {
      setDialog({
        isOpen: true,
        title: '無法執行操作',
        message: '沒有玩家可以強制離線',
        onConfirm: () => {},
        type: 'info',
      });
      return;
    }

    setDialog({
      isOpen: true,
      title: '強制全部玩家離線',
      message: `確定要強制所有 ${filteredPlayers.length} 位玩家離線嗎？此操作無法復原！`,
      onConfirm: async () => {
        try {
          const response = await forceAllPlayersOffline();
          if (response.statusCode === 1) {
            // 成功後重新獲取列表
            await fetchOnlinePlayers();
            setSearchId('');
            console.log('Successfully forced all players offline');
          } else {
            alert('強制全部離線失敗');
          }
        } catch (err) {
          console.error('Failed to force all players offline:', err);
          alert('操作失敗，請稍後再試');
        }
      },
      type: 'danger',
    });
  };

  // Filter players based on search input
  const filteredPlayers = players.filter(player =>
    player.id.toLowerCase().includes(searchId.toLowerCase()) ||
    player.name.toLowerCase().includes(searchId.toLowerCase())
  );

  if (loading) {
    return (
      <div className="mt-8">
        <div className="bg-gray-900 rounded-xl shadow-lg border-2 border-gray-800 p-6">
          <div className="text-center text-gray-400">載入中...</div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="mt-8">
        <div className="bg-gray-900 rounded-xl shadow-lg border-2 border-gray-800 p-6">
          <div className="text-center text-red-400">{error}</div>
          <button
            onClick={fetchOnlinePlayers}
            className="mt-4 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg mx-auto block"
          >
            重試
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="mt-8">
      <ConfirmDialog
        isOpen={dialog.isOpen}
        onClose={() => setDialog({ ...dialog, isOpen: false })}
        onConfirm={dialog.onConfirm}
        title={dialog.title}
        message={dialog.message}
        type={dialog.type}
      />

      <div className="bg-gray-900 rounded-xl shadow-lg border-2 border-gray-800">
        {/* Header */}
        <div className="p-6 border-b border-gray-800">
          <PageHeader
            totalPlayers={players.length}
            filteredCount={filteredPlayers.length}
            hasSearchQuery={!!searchId}
            onForceOfflineAll={handleForceOfflineAll}
            canForceOffline={filteredPlayers.length > 0}
          />

          {/* Search Box */}
          <SearchBar
            value={searchId}
            onChange={setSearchId}
          />
        </div>

        {/* Table */}
        <PlayersTable
          players={filteredPlayers}
          hasSearchQuery={!!searchId}
          onForceOffline={handleForceOffline}
          onClearSearch={() => setSearchId('')}
        />
      </div>
    </div>
  );
}