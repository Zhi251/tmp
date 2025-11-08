'use client'

import { useState } from 'react';
import PageHeader from './components/PageHeader';
import SearchBar from './components/SearchBar';
import ShopTable from './components/ShopTable';
import ConfirmDialog from './components/ConfirmDialog';

export interface ShopItem {
  id: string;
  name: string;
  currencyType: '鑽石' | '金幣';
  price: number;
  status: '上架' | '下架';
}

export default function ShopPage() {
  const [items, setItems] = useState<ShopItem[]>([
    {
      id: 'SHOP001',
      name: '生命藥水',
      currencyType: '金幣',
      price: 100,
      status: '上架'
    },
    {
      id: 'SHOP002',
      name: '魔法藥水',
      currencyType: '金幣',
      price: 150,
      status: '上架'
    },
    {
      id: 'SHOP003',
      name: '傳奇寶箱',
      currencyType: '鑽石',
      price: 500,
      status: '上架'
    },
    {
      id: 'SHOP004',
      name: '經驗加倍卡',
      currencyType: '鑽石',
      price: 200,
      status: '下架'
    },
    {
      id: 'SHOP005',
      name: '復活卷軸',
      currencyType: '鑽石',
      price: 300,
      status: '上架'
    },
  ]);

  const [searchQuery, setSearchQuery] = useState('');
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
    item.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
    item.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleUpdateItem = (id: string, name: string, currencyType: '鑽石' | '金幣', price: number) => {
    const item = items.find(i => i.id === id);
    setConfirmDialog({
      isOpen: true,
      title: '確認儲存',
      message: `確定要儲存對商品「${item?.name}」的修改嗎？`,
      type: 'success',
      onConfirm: () => {
        setItems(items.map(item =>
          item.id === id
            ? { ...item, name, currencyType, price }
            : item
        ));
        console.log('更新商品:', { id, name, currencyType, price });
        setConfirmDialog({ ...confirmDialog, isOpen: false });
      }
    });
  };

  const handleToggleStatus = (id: string) => {
    const item = items.find(i => i.id === id);
    const newStatus = item?.status === '上架' ? '下架' : '上架';
    setConfirmDialog({
      isOpen: true,
      title: `確認${newStatus}`,
      message: `確定要將商品「${item?.name}」${newStatus}嗎？`,
      type: newStatus === '下架' ? 'warning' : 'success',
      onConfirm: () => {
        setItems(items.map(item =>
          item.id === id
            ? { ...item, status: item.status === '上架' ? '下架' : '上架' }
            : item
        ));
        console.log('切換商品狀態:', id);
        setConfirmDialog({ ...confirmDialog, isOpen: false });
      }
    });
  };

  return (
    <div className="min-h-screen p-8">
      <PageHeader />
      <SearchBar searchQuery={searchQuery} onSearchChange={setSearchQuery} />
      <ShopTable
        items={filteredItems}
        onUpdateItem={handleUpdateItem}
        onToggleStatus={handleToggleStatus}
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
