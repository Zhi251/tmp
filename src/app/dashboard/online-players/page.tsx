'use client'

import { useState } from 'react';
import ConfirmDialog from './components/alert';
import PageHeader from './components/PageHeader';
import SearchBar from './components/SearchBar';
import PlayersTable from './components/PlayersTable';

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
  // Mock data - replace with actual API call
  const [players, setPlayers] = useState<Player[]>([
    { id: 'P001', name: '張三', level: 45 },
    { id: 'P002', name: '李四', level: 32 },
    { id: 'P003', name: '王五', level: 58 },
    { id: 'P004', name: '趙六', level: 21 },
    { id: 'P005', name: 'Alex', level: 67 },
  ]);

  const [searchId, setSearchId] = useState('');
  const [dialog, setDialog] = useState<DialogState>({
    isOpen: false,
    title: '',
    message: '',
    onConfirm: () => {},
  });

  const handleForceOffline = (playerId: string) => {
    setDialog({
      isOpen: true,
      title: '強制玩家離線',
      message: `確定要強制玩家 ${playerId} 離線嗎？`,
      onConfirm: () => {
        setPlayers(players.filter(player => player.id !== playerId));
        // TODO: Call API to force player offline
        console.log(`Forcing player ${playerId} offline`);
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
      onConfirm: () => {
        const playerIds = filteredPlayers.map(p => p.id);
        setPlayers(players.filter(player => !playerIds.includes(player.id)));
        // TODO: Call API to force all players offline
        console.log(`Forcing all players offline:`, playerIds);
        setSearchId('');
      },
      type: 'danger',
    });
  };

  // Filter players based on search input
  const filteredPlayers = players.filter(player =>
    player.id.toLowerCase().includes(searchId.toLowerCase())
  );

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