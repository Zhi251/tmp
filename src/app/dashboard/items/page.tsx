'use client'

import { useState } from 'react';
import PageHeader from './components/PageHeader';
import SearchBar from './components/SearchBar';
import ItemsTable from './components/ItemsTable';
import CreateItemDialog from './components/CreateItemDialog';
import ConfirmDialog from './components/ConfirmDialog';

interface Item {
  id: string;
  name: string;
  description: string;
  status: '已上架' | '未上架';
  updatedAt: string;
}

export default function ItemsPage() {
  const [items, setItems] = useState<Item[]>([
    {
      id: 'ITEM001',
      name: '鐵劍',
      description: '一把普通的鐵劍，適合新手使用',
      status: '已上架',
      updatedAt: '2025-11-07 10:30:00'
    },
    {
      id: 'ITEM002',
      name: '生命藥水',
      description: '恢復50點生命值',
      status: '已上架',
      updatedAt: '2025-11-06 15:20:00'
    },
    {
      id: 'ITEM003',
      name: '魔法杖',
      description: '增加魔法攻撃力的法杖',
      status: '未上架',
      updatedAt: '2025-11-05 09:15:00'
    },
    {
      id: 'ITEM004',
      name: '皮革盔甲',
      description: '輕型防具，提供基礎防護',
      status: '已上架',
      updatedAt: '2025-11-04 14:45:00'
    },
  ]);

  const [searchId, setSearchId] = useState('');
  const [createDialogOpen, setCreateDialogOpen] = useState(false);
  const [confirmDialog, setConfirmDialog] = useState<{
    isOpen: boolean;
    title: string;
    message: string;
    onConfirm: () => void;
    type?: 'warning' | 'danger' | 'success';
  }>({
    isOpen: false,
    title: '',
    message: '',
    onConfirm: () => {}
  });

  const filteredItems = items.filter(item =>
    item.id.toLowerCase().includes(searchId.toLowerCase())
  );

  const handleCreateItem = (newItem: Omit<Item, 'updatedAt' | 'status'>) => {
    const item: Item = {
      ...newItem,
      status: '未上架',
      updatedAt: new Date().toLocaleString('zh-TW', {
        year: 'numeric',
        month: '2-digit',
        day: '2-digit',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: false
      }).replace(/\//g, '-')
    };
    setItems([item, ...items]);
    setCreateDialogOpen(false);
    console.log('創建道具:', item);
  };

  const handleUpdateItem = (id: string, name: string, description: string) => {
    setConfirmDialog({
      isOpen: true,
      title: '確認儲存',
      message: `確定要儲存對道具 ${id} 的修改嗎？`,
      type: 'success',
      onConfirm: () => {
        const updatedAt = new Date().toLocaleString('zh-TW', {
          year: 'numeric',
          month: '2-digit',
          day: '2-digit',
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit',
          hour12: false
        }).replace(/\//g, '-');

        setItems(items.map(item =>
          item.id === id
            ? { ...item, name, description, updatedAt }
            : item
        ));
        console.log('更新道具:', { id, name, description });
        setConfirmDialog({ ...confirmDialog, isOpen: false });
      }
    });
  };

  const handleDeleteItem = (id: string) => {
    setConfirmDialog({
      isOpen: true,
      title: '確認刪除',
      message: `確定要刪除道具 ${id} 嗎？此操作無法復原。`,
      type: 'danger',
      onConfirm: () => {
        setItems(items.filter(item => item.id !== id));
        console.log('刪除道具:', id);
        setConfirmDialog({ ...confirmDialog, isOpen: false });
      }
    });
  };

  return (
    <div className="mt-8">
      <ConfirmDialog
        isOpen={confirmDialog.isOpen}
        title={confirmDialog.title}
        message={confirmDialog.message}
        type={confirmDialog.type}
        onConfirm={confirmDialog.onConfirm}
        onCancel={() => setConfirmDialog({ ...confirmDialog, isOpen: false })}
      />

      <CreateItemDialog
        isOpen={createDialogOpen}
        onClose={() => setCreateDialogOpen(false)}
        onConfirm={handleCreateItem}
      />

      <div className="bg-gray-900 rounded-xl shadow-lg border-2 border-gray-800">
        {/* Header */}
        <div className="p-6 border-b border-gray-800">
          <PageHeader onCreateClick={() => setCreateDialogOpen(true)} />

          {/* Search Box */}
          <SearchBar
            searchId={searchId}
            onSearchChange={setSearchId}
          />
        </div>

        {/* Table */}
        <div className="p-6">
          <ItemsTable
            items={filteredItems}
            onUpdateItem={handleUpdateItem}
            onDeleteItem={handleDeleteItem}
          />
        </div>
      </div>
    </div>
  );
}
