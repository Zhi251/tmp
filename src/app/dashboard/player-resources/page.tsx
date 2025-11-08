'use client'

import { useState } from 'react';
import { Wallet, Plus } from 'lucide-react';
import SearchBar from './components/SearchBar';
import PlayerInfo from './components/PlayerInfo';
import ResourcesCard from './components/ResourcesCard';
import ItemsTable from './components/ItemsTable';
import AddItemDialog from './components/AddItemDialog';
import ConfirmDialog from './components/ConfirmDialog';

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

// Mock data - 實際使用時應從 API 獲取
const mockPlayerData: { [key: string]: PlayerData } = {
  'P001': {
    playerId: 'P001',
    playerName: '張三',
    email: 'zhangsan@example.com',
    status: 'normal',
    level: 45,
    diamonds: 1250,
    gold: 98500,
    banRecords: 0,
    items: [
      { itemId: 'ITEM001', itemName: '鐵劍', quantity: 3 },
      { itemId: 'ITEM002', itemName: '生命藥水', quantity: 15 },
      { itemId: 'ITEM005', itemName: '魔法卷軸', quantity: 5 },
    ]
  },
  'P002': {
    playerId: 'P002',
    playerName: '李四',
    email: 'lisi@example.com',
    status: 'banned',
    level: 32,
    diamonds: 450,
    gold: 52000,
    banRecords: 2,
    items: [
      { itemId: 'ITEM003', itemName: '魔法杖', quantity: 1 },
      { itemId: 'ITEM002', itemName: '生命藥水', quantity: 8 },
    ]
  },
  'P003': {
    playerId: 'P003',
    playerName: '王五',
    email: 'wangwu@example.com',
    status: 'normal',
    level: 58,
    diamonds: 3200,
    gold: 156000,
    banRecords: 1,
    items: [
      { itemId: 'ITEM001', itemName: '鐵劍', quantity: 2 },
      { itemId: 'ITEM004', itemName: '皮革盔甲', quantity: 1 },
      { itemId: 'ITEM002', itemName: '生命藥水', quantity: 25 },
      { itemId: 'ITEM006', itemName: '傳送石', quantity: 10 },
    ]
  }
};

export default function PlayerResourcesPage() {
  const [searchId, setSearchId] = useState('');
  const [playerData, setPlayerData] = useState<PlayerData | null>(null);
  const [addItemDialogOpen, setAddItemDialogOpen] = useState(false);
  const [confirmDialog, setConfirmDialog] = useState<{
    isOpen: boolean;
    title: string;
    message: string;
    onConfirm: () => void;
    type?: 'warning' | 'danger' | 'success' | 'info';
  }>({
    isOpen: false,
    title: '',
    message: '',
    onConfirm: () => {}
  });

  const handleSearch = () => {
    if (!searchId.trim()) return;

    // 模擬 API 調用
    const foundPlayer = mockPlayerData[searchId.toUpperCase()];
    if (foundPlayer) {
      setPlayerData({ ...foundPlayer });
    } else {
      setConfirmDialog({
        isOpen: true,
        title: '找不到玩家',
        message: `找不到 ID 為 "${searchId}" 的玩家，請確認輸入正確的玩家 ID。`,
        onConfirm: () => {},
        type: 'info'
      });
      setPlayerData(null);
    }
  };

  const handleUpdateDiamonds = (newValue: number) => {
    if (!playerData) return;

    setConfirmDialog({
      isOpen: true,
      title: '確認更新鑽石',
      message: `確定要將玩家 ${playerData.playerId} 的鑽石從 ${playerData.diamonds} 更新為 ${newValue} 嗎？`,
      type: 'success',
      onConfirm: () => {
        setPlayerData({ ...playerData, diamonds: newValue });
        console.log(`更新玩家 ${playerData.playerId} 的鑽石為 ${newValue}`);
      }
    });
  };

  const handleUpdateGold = (newValue: number) => {
    if (!playerData) return;

    setConfirmDialog({
      isOpen: true,
      title: '確認更新金幣',
      message: `確定要將玩家 ${playerData.playerId} 的金幣從 ${playerData.gold} 更新為 ${newValue} 嗎？`,
      type: 'success',
      onConfirm: () => {
        setPlayerData({ ...playerData, gold: newValue });
        console.log(`更新玩家 ${playerData.playerId} 的金幣為 ${newValue}`);
      }
    });
  };

  const handleUpdateItemQuantity = (itemId: string, newQuantity: number) => {
    if (!playerData) return;

    const item = playerData.items.find(i => i.itemId === itemId);
    if (!item) return;

    setConfirmDialog({
      isOpen: true,
      title: '確認更新道具數量',
      message: `確定要將道具 "${item.itemName}" (${itemId}) 的數量從 ${item.quantity} 更新為 ${newQuantity} 嗎？`,
      type: 'success',
      onConfirm: () => {
        const updatedItems = playerData.items.map(i =>
          i.itemId === itemId ? { ...i, quantity: newQuantity } : i
        );
        setPlayerData({ ...playerData, items: updatedItems });
        console.log(`更新道具 ${itemId} 數量為 ${newQuantity}`);
      }
    });
  };

  const handleDeleteItem = (itemId: string) => {
    if (!playerData) return;

    const item = playerData.items.find(i => i.itemId === itemId);
    if (!item) return;

    setConfirmDialog({
      isOpen: true,
      title: '確認刪除道具',
      message: `確定要從玩家 ${playerData.playerId} 的背包中刪除道具 "${item.itemName}" (${itemId}) 嗎？此操作無法復原！`,
      type: 'danger',
      onConfirm: () => {
        const updatedItems = playerData.items.filter(i => i.itemId !== itemId);
        setPlayerData({ ...playerData, items: updatedItems });
        console.log(`刪除道具 ${itemId}`);
      }
    });
  };

  const handleAddItem = (itemId: string, quantity: number) => {
    if (!playerData) return;

    // 檢查道具是否已存在
    const existingItem = playerData.items.find(i => i.itemId === itemId);
    if (existingItem) {
      setConfirmDialog({
        isOpen: true,
        title: '道具已存在',
        message: `玩家已擁有道具 ID: ${itemId}，目前數量為 ${existingItem.quantity}。請直接編輯數量，或使用不同的道具 ID。`,
        onConfirm: () => {},
        type: 'warning'
      });
      return;
    }

    // 使用道具 ID 作為名稱，或者可以從資料庫/API 獲取名稱
    const itemName = itemId; // 可以在這裡添加邏輯從 ID 獲取名稱
    const newItem: PlayerItem = { itemId, itemName, quantity };
    const updatedItems = [...playerData.items, newItem];
    setPlayerData({ ...playerData, items: updatedItems });
    console.log(`新增道具 ${itemId} 給玩家 ${playerData.playerId}`);
  };

  return (
    <div className="p-6 space-y-6">
      {/* Header Section */}
      <div className="mb-8">
        <div className="flex items-center gap-3 mb-3">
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
          onSearch={handleSearch}
        />
      </div>

      {/* Player Data Display */}
      {playerData && (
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
      {!playerData && (
        <div className="bg-gradient-to-br from-gray-800 to-gray-900 rounded-xl p-12 border-2 border-gray-700 shadow-lg text-center">
          <Wallet className="w-16 h-16 mx-auto mb-4 text-gray-600" />
          <h3 className="text-xl font-bold text-gray-400 mb-2">尚未搜尋玩家</h3>
          <p className="text-gray-500">請在上方搜尋框中輸入玩家 ID 進行搜尋</p>
          <p className="text-gray-600 text-sm mt-2">提示：試試 P001、P002 或 P003</p>
        </div>
      )}

      {/* Dialogs */}
      <AddItemDialog
        isOpen={addItemDialogOpen}
        onClose={() => setAddItemDialogOpen(false)}
        onAdd={handleAddItem}
      />

      <ConfirmDialog
        isOpen={confirmDialog.isOpen}
        title={confirmDialog.title}
        message={confirmDialog.message}
        onConfirm={confirmDialog.onConfirm}
        onCancel={() => setConfirmDialog({ ...confirmDialog, isOpen: false })}
        type={confirmDialog.type}
      />
    </div>
  );
}
