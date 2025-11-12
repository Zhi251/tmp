'use client'

import { useState, useEffect } from 'react';
import { Wallet, Plus, ArrowLeft } from 'lucide-react';
import { useParams, useRouter } from 'next/navigation';
import SearchBar from '../../player-resources/components/SearchBar';
import PlayerInfo from '../../player-resources/components/PlayerInfo';
import ResourcesCard from '../../player-resources/components/ResourcesCard';
import ItemsTable from '../../player-resources/components/ItemsTable';
import AddItemDialog from '../../player-resources/components/AddItemDialog';
import ConfirmDialog from '../../player-resources/components/ConfirmDialog';
import { GetPlayerInfo, GetPlayerCurrency, GetPlayerResources, UpdatePlayerCurrency, UpdatePlayerResource, AddPlayerResource, DeletePlayerResource } from '@/lib/resources';

interface PlayerItem {
  itemId: string;
  itemName: string;
  quantity: number;
}

interface PlayerData {
  playerId: string;
  playerName: string;
  email: string;
  status: 'normal' | 'banned';
  level: number;
  diamonds: number;
  gold: number;
  banRecords: number;
  items: PlayerItem[];
}

interface PropItem {
  propsId: string;
  propsName: string;
  num: number;
}

export default function PlayerDetailPage() {
  const params = useParams();
  const router = useRouter();
  const playerId = params.playerId as string;

  const [searchId, setSearchId] = useState(playerId || '');
  const [playerData, setPlayerData] = useState<PlayerData | null>(null);
  const [addItemDialogOpen, setAddItemDialogOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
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

  // Load player data on mount
  useEffect(() => {
    if (playerId) {
      handleSearch(playerId);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [playerId]);

  const handleSearch = async (id?: string) => {
    const searchPlayerId = id || searchId;
    if (!searchPlayerId.trim()) return;

    setIsLoading(true);
    try {
      // Fetch all three API endpoints in parallel
      const [infoRes, currencyRes, resourcesRes] = await Promise.all([
        GetPlayerInfo(searchPlayerId),
        GetPlayerCurrency(searchPlayerId),
        GetPlayerResources(searchPlayerId)
      ]);

      // Check if all requests were successful
      if (infoRes.statusCode === 1 && currencyRes.statusCode === 1 && resourcesRes.statusCode === 1) {
        const info = infoRes.data;
        const currency = currencyRes.data;
        const resources = resourcesRes.data;

        // Map API response to PlayerData interface
        const mappedPlayerData: PlayerData = {
          playerId: info.id,
          playerName: info.username,
          email: info.email,
          status: info.status === 'ACTIVE' ? 'normal' : 'banned',
          level: info.exp,
          diamonds: currency.diamond,
          gold: currency.gold,
          banRecords: info.banlog_count,
          items: resources.props.map((prop: PropItem) => ({
            itemId: prop.propsId,
            itemName: prop.propsName,
            quantity: prop.num
          }))
        };

        setPlayerData(mappedPlayerData);

        // Update URL if searching for a different player
        if (searchPlayerId !== playerId) {
          router.push(`/dashboard/players/${searchPlayerId}`);
        }
      } else {
        setConfirmDialog({
          isOpen: true,
          title: '獲取資料失敗',
          message: '無法獲取玩家資料，請稍後再試。',
          onConfirm: () => {},
          type: 'warning'
        });
        setPlayerData(null);
      }
    } catch (error) {
      console.error('Search player failed:', error);
      setConfirmDialog({
        isOpen: true,
        title: '找不到玩家',
        message: `找不到 ID 為 "${searchPlayerId}" 的玩家，請確認輸入正確的玩家 ID。`,
        onConfirm: () => {},
        type: 'info'
      });
      setPlayerData(null);
    } finally {
      setIsLoading(false);
    }
  };

  const handleUpdateDiamonds = async (newValue: number) => {
    if (!playerData) return;

    setConfirmDialog({
      isOpen: true,
      title: '確認更新鑽石',
      message: `確定要將玩家 ${playerData.playerId} 的鑽石從 ${playerData.diamonds} 更新為 ${newValue} 嗎？`,
      type: 'success',
      showCancelButton: true,
      onConfirm: async () => {
        try {
          const result = await UpdatePlayerCurrency(playerData.playerId, newValue, undefined);
          if (result.statusCode === 1) {
            setPlayerData({ ...playerData, diamonds: result.data.diamond });
            setConfirmDialog({
              isOpen: true,
              title: '更新成功',
              message: `玩家鑽石已成功更新為 ${result.data.diamond}`,
              onConfirm: () => {},
              type: 'success',
              showCancelButton: false,
              autoCloseDelay: 5000
            });
          } else {
            setConfirmDialog({
              isOpen: true,
              title: '更新失敗',
              message: '更新鑽石失敗，請稍後再試。',
              onConfirm: () => {},
              type: 'warning',
              showCancelButton: false,
              autoCloseDelay: 5000
            });
          }
        } catch (error) {
          console.error('Update diamonds failed:', error);
          setConfirmDialog({
            isOpen: true,
            title: '更新失敗',
            message: '更新鑽石時發生錯誤，請稍後再試。',
            onConfirm: () => {},
            type: 'warning',
            showCancelButton: false,
            autoCloseDelay: 5000
          });
        }
      }
    });
  };

  const handleUpdateGold = async (newValue: number) => {
    if (!playerData) return;

    setConfirmDialog({
      isOpen: true,
      title: '確認更新金幣',
      message: `確定要將玩家 ${playerData.playerId} 的金幣從 ${playerData.gold} 更新為 ${newValue} 嗎？`,
      type: 'success',
      showCancelButton: true,
      onConfirm: async () => {
        try {
          const result = await UpdatePlayerCurrency(playerData.playerId, undefined, newValue);
          if (result.statusCode === 1) {
            setPlayerData({ ...playerData, gold: result.data.gold });
            setConfirmDialog({
              isOpen: true,
              title: '更新成功',
              message: `玩家金幣已成功更新為 ${result.data.gold}`,
              onConfirm: () => {},
              type: 'success',
              showCancelButton: false,
              autoCloseDelay: 5000
            });
          } else {
            setConfirmDialog({
              isOpen: true,
              title: '更新失敗',
              message: '更新金幣失敗，請稍後再試。',
              onConfirm: () => {},
              type: 'warning',
              showCancelButton: false,
              autoCloseDelay: 5000
            });
          }
        } catch (error) {
          console.error('Update gold failed:', error);
          setConfirmDialog({
            isOpen: true,
            title: '更新失敗',
            message: '更新金幣時發生錯誤，請稍後再試。',
            onConfirm: () => {},
            type: 'warning',
            showCancelButton: false,
            autoCloseDelay: 5000
          });
        }
      }
    });
  };

  const handleUpdateItemQuantity = async (itemId: string, newQuantity: number) => {
    if (!playerData) return;

    const item = playerData.items.find(i => i.itemId === itemId);
    if (!item) return;

    setConfirmDialog({
      isOpen: true,
      title: '確認更新道具數量',
      message: `確定要將道具 "${item.itemName}" (${itemId}) 的數量從 ${item.quantity} 更新為 ${newQuantity} 嗎？`,
      type: 'success',
      showCancelButton: true,
      onConfirm: async () => {
        try {
          const result = await UpdatePlayerResource(playerData.playerId, itemId, newQuantity);
          if (result.statusCode === 1) {
            const updatedItems = playerData.items.map(i =>
              i.itemId === itemId ? { ...i, quantity: result.data.num } : i
            );
            setPlayerData({ ...playerData, items: updatedItems });
            setConfirmDialog({
              isOpen: true,
              title: '更新成功',
              message: `道具數量已成功更新為 ${result.data.num}`,
              onConfirm: () => {},
              type: 'success',
              showCancelButton: false,
              autoCloseDelay: 5000
            });
          } else {
            setConfirmDialog({
              isOpen: true,
              title: '更新失敗',
              message: '更新道具數量失敗，請稍後再試。',
              onConfirm: () => {},
              type: 'warning',
              showCancelButton: false,
              autoCloseDelay: 5000
            });
          }
        } catch (error) {
          console.error('Update item quantity failed:', error);
          setConfirmDialog({
            isOpen: true,
            title: '更新失敗',
            message: '更新道具數量時發生錯誤，請稍後再試。',
            onConfirm: () => {},
            type: 'warning',
            showCancelButton: false,
            autoCloseDelay: 5000
          });
        }
      }
    });
  };

  const handleDeleteItem = async (itemId: string) => {
    if (!playerData) return;

    const item = playerData.items.find(i => i.itemId === itemId);
    if (!item) return;

    setConfirmDialog({
      isOpen: true,
      title: '確認刪除道具',
      message: `確定要從玩家 ${playerData.playerId} 的背包中刪除道具 "${item.itemName}" (${itemId}) 嗎？此操作無法復原！`,
      type: 'danger',
      showCancelButton: true,
      onConfirm: async () => {
        try {
          const result = await DeletePlayerResource(playerData.playerId, itemId);
          if (result.statusCode === 1) {
            const updatedItems = playerData.items.filter(i => i.itemId !== itemId);
            setPlayerData({ ...playerData, items: updatedItems });
            setConfirmDialog({
              isOpen: true,
              title: '刪除成功',
              message: result.data.message || '道具已成功刪除',
              onConfirm: () => {},
              type: 'success',
              showCancelButton: false,
              autoCloseDelay: 5000
            });
          } else {
            setConfirmDialog({
              isOpen: true,
              title: '刪除失敗',
              message: '刪除道具失敗，請稍後再試。',
              onConfirm: () => {},
              type: 'warning',
              showCancelButton: false,
              autoCloseDelay: 5000
            });
          }
        } catch (error) {
          console.error('Delete item failed:', error);
          setConfirmDialog({
            isOpen: true,
            title: '刪除失敗',
            message: '刪除道具時發生錯誤，請稍後再試。',
            onConfirm: () => {},
            type: 'warning',
            showCancelButton: false,
            autoCloseDelay: 5000
          });
        }
      }
    });
  };

  const handleAddItem = async (itemId: string, quantity: number) => {
    if (!playerData) return;

    // 檢查道具是否已存在
    const existingItem = playerData.items.find(i => i.itemId === itemId);
    if (existingItem) {
      setConfirmDialog({
        isOpen: true,
        title: '道具已存在',
        message: `玩家已擁有道具 ID: ${itemId}，目前數量為 ${existingItem.quantity}。請直接編輯數量，或使用不同的道具 ID。`,
        onConfirm: () => {},
        type: 'warning',
        showCancelButton: false,
        autoCloseDelay: 5000
      });
      return;
    }

    try {
      const result = await AddPlayerResource(playerData.playerId, itemId, quantity);
      if (result.statusCode === 1) {
        const newItem: PlayerItem = {
          itemId: result.data.propsId,
          itemName: result.data.propsId,
          quantity: result.data.num
        };
        const updatedItems = [...playerData.items, newItem];
        setPlayerData({ ...playerData, items: updatedItems });
        setConfirmDialog({
          isOpen: true,
          title: '新增成功',
          message: `道具已成功新增到玩家背包`,
          onConfirm: () => {},
          type: 'success',
          showCancelButton: false,
          autoCloseDelay: 5000
        });
      } else {
        setConfirmDialog({
          isOpen: true,
          title: '新增失敗',
          message: '新增道具失敗，請稍後再試。',
          onConfirm: () => {},
          type: 'warning',
          showCancelButton: false,
          autoCloseDelay: 5000
        });
      }
    } catch (error) {
      console.error('Add item failed:', error);
      setConfirmDialog({
        isOpen: true,
        title: '新增失敗',
        message: '新增道具時發生錯誤，請稍後再試。',
        onConfirm: () => {},
        type: 'warning',
        showCancelButton: false,
        autoCloseDelay: 5000
      });
    }
  };

  return (
    <div className="p-6 space-y-6">
      {/* Header Section with Back Button */}
      <div className="mb-8">
        <div className="flex items-center gap-3 mb-3">
          <button
            onClick={() => router.push('/dashboard/players')}
            className="p-3 bg-gray-800 hover:bg-gray-700 rounded-lg transition-colors border border-gray-700"
            title="返回玩家管理"
          >
            <ArrowLeft className="w-6 h-6 text-white" />
          </button>
          <div className="p-3 bg-gradient-to-r from-purple-600 to-blue-600 rounded-lg">
            <Wallet className="w-6 h-6 text-white" />
          </div>
          <div>
            <h1 className="text-3xl font-bold text-white">玩家資源管理</h1>
            <p className="text-gray-400 mt-1">搜尋並管理玩家的資源、道具和相關資訊</p>
          </div>
        </div>
      </div>

      {/* Search Bar */}
      <div className="bg-gradient-to-br from-gray-800 to-gray-900 rounded-xl p-6 border-2 border-gray-700 shadow-lg">
        <SearchBar
          searchId={searchId}
          onSearchChange={setSearchId}
          onSearch={() => handleSearch()}
        />
        {isLoading && (
          <div className="mt-4 text-center text-gray-400">
            <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-purple-500"></div>
            <p className="mt-2">載入中...</p>
          </div>
        )}
      </div>

      {/* Player Data Display */}
      {playerData && !isLoading && (
        <div className="space-y-6 animate-fadeIn">
          {/* Player Info */}
          <PlayerInfo
            playerId={playerData.playerId}
            playerName={playerData.playerName}
            email={playerData.email}
            status={playerData.status}
            level={playerData.level}
            banRecords={playerData.banRecords}
          />

          {/* Resources */}
          <ResourcesCard
            diamonds={playerData.diamonds}
            gold={playerData.gold}
            onUpdateDiamonds={handleUpdateDiamonds}
            onUpdateGold={handleUpdateGold}
          />

          {/* Items */}
          <div className="space-y-4">
            <div className="flex justify-end">
              <button
                onClick={() => setAddItemDialogOpen(true)}
                className="flex items-center gap-2 px-4 py-2.5 bg-gradient-to-r from-green-600 to-green-700 hover:from-green-500 hover:to-green-600 text-white rounded-lg font-semibold transition-all duration-300 border border-green-500/30 hover:border-green-400/50 shadow-lg"
              >
                <Plus className="w-5 h-5" />
                新增道具
              </button>
            </div>

            <ItemsTable
              items={playerData.items}
              onUpdateQuantity={handleUpdateItemQuantity}
              onDeleteItem={handleDeleteItem}
            />
          </div>
        </div>
      )}

      {/* Empty State */}
      {!playerData && !isLoading && (
        <div className="bg-gradient-to-br from-gray-800 to-gray-900 rounded-xl p-12 border-2 border-gray-700 shadow-lg text-center">
          <Wallet className="w-16 h-16 mx-auto mb-4 text-gray-600" />
          <h3 className="text-xl font-bold text-gray-400 mb-2">找不到玩家資料</h3>
          <p className="text-gray-500">請在上方搜尋框中輸入玩家 ID 進行搜尋</p>
        </div>
      )}

      {/* Dialogs */}
      <AddItemDialog
        isOpen={addItemDialogOpen}
        onClose={() => setAddItemDialogOpen(false)}
        onAdd={handleAddItem}
        existingItemIds={playerData?.items.map(item => item.itemId) || []}
      />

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
