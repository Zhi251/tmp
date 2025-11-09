'use client'

import { useState, useEffect } from 'react';
import PageHeader from './components/PageHeader';
import SearchBar from './components/SearchBar';
import ShopTable from './components/ShopTable';
import ConfirmDialog from './components/ConfirmDialog';
import SuccessDialog from './components/SuccessDialog';
import { GetShopItems, UpdateShopItem, ToggleShopItemView } from '@/lib/shop';

export interface ShopItem {
  id: string;
  name: string;
  currencyType: '鑽石' | '金幣';
  price: number;
  status: '上架' | '下架';
}

interface ApiShopItem {
  propsId: string;
  propsName: string;
  view: boolean;
  currency: 'GOLD' | 'DIAMOND';
  price: number;
}

export default function ShopPage() {
  const [items, setItems] = useState<ShopItem[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [isLoading, setIsLoading] = useState(true);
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

  const [successDialog, setSuccessDialog] = useState<{
    isOpen: boolean;
    title: string;
    message: string;
  }>({
    isOpen: false,
    title: '',
    message: ''
  });

  // Load shop items on component mount
  useEffect(() => {
    loadShopItems();
  }, []);

  const loadShopItems = async () => {
    try {
      setIsLoading(true);
      const response = await GetShopItems();

      if (response.statusCode === 1 && response.data) {
        // Transform API data to our ShopItem format
        const transformedItems: ShopItem[] = response.data.data.map((item: ApiShopItem) => ({
          id: item.propsId,
          name: item.propsName,
          currencyType: item.currency === 'GOLD' ? '金幣' : '鑽石',
          price: item.price,
          status: item.view ? '上架' : '下架'
        }));
        setItems(transformedItems);
      }
    } catch (error) {
      console.error('Failed to load shop items:', error);
      alert('載入商品失敗，請稍後再試');
    } finally {
      setIsLoading(false);
    }
  };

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
      onConfirm: async () => {
        try {
          // Convert currencyType to API format
          const currency = currencyType === '金幣' ? 'GOLD' : 'DIAMOND';

          const response = await UpdateShopItem(id, name, currency, price);

          if (response.statusCode === 1) {
            // Update local state
            setItems(items.map(item =>
              item.id === id
                ? { ...item, name, currencyType, price }
                : item
            ));
            console.log('更新商品成功:', response.data);
            setSuccessDialog({
              isOpen: true,
              title: '更新成功',
              message: '商品資訊已成功更新！'
            });
          }
        } catch (error) {
          console.error('更新商品失敗:', error);
          alert('更新商品失敗，請稍後再試');
        } finally {
          setConfirmDialog({ ...confirmDialog, isOpen: false });
        }
      }
    });
  };

  const handleToggleStatus = (id: string) => {
    const item = items.find(i => i.id === id);
    const newStatus = item?.status === '上架' ? '下架' : '上架';
    const newView = newStatus === '上架';

    setConfirmDialog({
      isOpen: true,
      title: `確認${newStatus}`,
      message: `確定要將商品「${item?.name}」${newStatus}嗎？`,
      type: newStatus === '下架' ? 'warning' : 'success',
      onConfirm: async () => {
        try {
          const response = await ToggleShopItemView(id, newView);

          if (response.statusCode === 1) {
            // Update local state
            setItems(items.map(item =>
              item.id === id
                ? { ...item, status: newStatus }
                : item
            ));
            console.log('切換商品狀態成功:', response.data);
            setSuccessDialog({
              isOpen: true,
              title: `${newStatus}成功`,
              message: `商品「${item?.name}」已成功${newStatus}！`
            });
          }
        } catch (error) {
          console.error('切換商品狀態失敗:', error);
          alert('切換商品狀態失敗，請稍後再試');
        } finally {
          setConfirmDialog({ ...confirmDialog, isOpen: false });
        }
      }
    });
  };

  if (isLoading) {
    return (
      <div className="min-h-screen p-8 flex items-center justify-center">
        <div className="text-xl">載入中...</div>
      </div>
    );
  }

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
      <SuccessDialog
        isOpen={successDialog.isOpen}
        title={successDialog.title}
        message={successDialog.message}
        onClose={() => setSuccessDialog({ ...successDialog, isOpen: false })}
      />
    </div>
  );
}
