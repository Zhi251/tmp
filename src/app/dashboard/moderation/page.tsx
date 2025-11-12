'use client'

import { useState } from 'react';
import { Shield } from 'lucide-react';
import SearchBar from './components/SearchBar';
import PlayerInfoCard from './components/PlayerInfoCard';
import BanLogsTable, { BanLog } from './components/BanLogsTable';
import BanDialog from './components/BanDialog';
import ConfirmDialog from './components/ConfirmDialog';
import { GetPlayerById, GetBanLogs, BanPlayer } from '@/lib/moderation';
import { expToLevel } from '@/lib/levelUtils';

interface PlayerData {
  id: string;
  email: string;
  status: 'ACTIVE' | 'INACTIVE';
  username: string;
  exp: number;
  banlog_count: number;
}

export default function Page() {
  const [searchId, setSearchId] = useState('');
  const [loading, setLoading] = useState(false);
  const [playerData, setPlayerData] = useState<PlayerData | null>(null);
  const [banLogs, setBanLogs] = useState<BanLog[]>([]);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [actionType, setActionType] = useState<'ban' | 'unban'>('ban');
  const [confirmDialog, setConfirmDialog] = useState<{
    isOpen: boolean;
    title: string;
    message: string;
    onConfirm: () => void;
    type?: 'warning' | 'danger' | 'success' | 'info';
    showCancelButton?: boolean;
    autoCloseDelay?: number;
  }>({
    isOpen: false,
    title: '',
    message: '',
    onConfirm: () => {},
    showCancelButton: true,
    autoCloseDelay: 0
  });

  const handleSearch = async () => {
    if (!searchId.trim()) return;

    setLoading(true);

    try {
      // Fetch player data
      const playerResponse = await GetPlayerById(searchId.trim());

      if (playerResponse.statusCode === 1 && playerResponse.data) {
        setPlayerData(playerResponse.data);

        // Fetch ban logs
        const logsResponse = await GetBanLogs(searchId.trim());
        if (logsResponse.statusCode === 1 && logsResponse.data && logsResponse.data.data) {
          setBanLogs(logsResponse.data.data);
        } else {
          setBanLogs([]);
        }
      } else {
        setConfirmDialog({
          isOpen: true,
          title: '獲取資料失敗',
          message: '無法獲取玩家資料，請稍後再試。',
          onConfirm: () => {},
          type: 'warning',
          showCancelButton: false,
          autoCloseDelay: 5000
        });
        setPlayerData(null);
        setBanLogs([]);
      }
    } catch (err) {
      console.error('Search error:', err);
      setConfirmDialog({
        isOpen: true,
        title: '找不到玩家',
        message: `找不到 ID 為 "${searchId}" 的玩家，請確認輸入正確的玩家 ID。`,
        onConfirm: () => {},
        type: 'info',
        showCancelButton: false,
        autoCloseDelay: 5000
      });
      setPlayerData(null);
      setBanLogs([]);
    } finally {
      setLoading(false);
    }
  };

  const handleBanClick = () => {
    setActionType('ban');
    setDialogOpen(true);
  };

  const handleUnbanClick = () => {
    setActionType('unban');
    setDialogOpen(true);
  };

  const handleConfirmAction = async (reason: string) => {
    if (!playerData) return;

    try {
      // type: 0 = ban, 1 = unban
      const type = actionType === 'ban' ? 0 : 1;
      const response = await BanPlayer(playerData.id, type, reason);

      if (response.statusCode === 1) {
        // Update player status locally
        setPlayerData({
          ...playerData,
          status: actionType === 'ban' ? 'INACTIVE' : 'ACTIVE',
          banlog_count: playerData.banlog_count + 1
        });

        // Refresh ban logs
        const logsResponse = await GetBanLogs(playerData.id);
        if (logsResponse.statusCode === 1 && logsResponse.data && logsResponse.data.data) {
          setBanLogs(logsResponse.data.data);
        }

        // Show success message
        setConfirmDialog({
          isOpen: true,
          title: `${actionType === 'ban' ? '封禁' : '解除封禁'}成功`,
          message: `已成功${actionType === 'ban' ? '封禁' : '解除封禁'}玩家 ${playerData.username}`,
          onConfirm: () => {},
          type: 'success',
          showCancelButton: false,
          autoCloseDelay: 5000
        });
      } else {
        setConfirmDialog({
          isOpen: true,
          title: `${actionType === 'ban' ? '封禁' : '解除封禁'}失敗`,
          message: `${actionType === 'ban' ? '封禁' : '解除封禁'}失敗，請稍後再試。`,
          onConfirm: () => {},
          type: 'warning',
          showCancelButton: false,
          autoCloseDelay: 5000
        });
      }
    } catch (error) {
      console.error('Ban/Unban error:', error);
      setConfirmDialog({
        isOpen: true,
        title: '操作失敗',
        message: `${actionType === 'ban' ? '封禁' : '解除封禁'}時發生錯誤，請稍後再試。`,
        onConfirm: () => {},
        type: 'warning',
        showCancelButton: false,
        autoCloseDelay: 5000
      });
    }
  };

  return (
    <div className="p-6 space-y-6">
      {/* Header Section */}
      <div className="mb-8">
        <div className="flex items-center gap-3 mb-3">
          <div className="p-3 bg-gradient-to-r from-red-600 to-orange-600 rounded-lg">
            <Shield className="w-6 h-6 text-white" />
          </div>
          <div>
            <h1 className="text-3xl font-bold text-white">違規管理</h1>
            <p className="text-gray-400 mt-1">搜尋玩家並管理封禁狀態</p>
          </div>
        </div>
      </div>

      {/* Search Bar */}
      <div className="bg-gradient-to-br from-gray-800 to-gray-900 rounded-xl p-6 border-2 border-gray-700 shadow-lg">
        <SearchBar
          value={searchId}
          onChange={setSearchId}
          onSearch={handleSearch}
        />
        {loading && (
          <div className="mt-4 text-center text-gray-400">
            <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-red-500"></div>
            <p className="mt-2">載入中...</p>
          </div>
        )}
      </div>

      {/* Player Data Display */}
      {playerData && !loading && (
        <div className="space-y-6 animate-fadeIn">
          <PlayerInfoCard
            playerId={playerData.id}
            playerName={playerData.username}
            email={playerData.email}
            status={playerData.status}
            level={expToLevel(playerData.exp)}
            banCount={playerData.banlog_count}
            onBanClick={handleBanClick}
            onUnbanClick={handleUnbanClick}
          />

          <BanLogsTable logs={banLogs} />
        </div>
      )}

      {/* Ban Dialog */}
      {playerData && (
        <BanDialog
          isOpen={dialogOpen}
          onClose={() => setDialogOpen(false)}
          onConfirm={handleConfirmAction}
          playerName={playerData.username}
          actionType={actionType}
        />
      )}

      {/* Confirm Dialog */}
      <ConfirmDialog
        isOpen={confirmDialog.isOpen}
        title={confirmDialog.title}
        message={confirmDialog.message}
        onConfirm={confirmDialog.onConfirm}
        onCancel={() => setConfirmDialog({ ...confirmDialog, isOpen: false })}
        type={confirmDialog.type}
        showCancelButton={confirmDialog.showCancelButton}
        autoCloseDelay={confirmDialog.autoCloseDelay}
      />
    </div>
  );
}