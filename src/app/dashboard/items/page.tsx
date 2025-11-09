'use client'

import { useState, useEffect } from 'react';
import PageHeader from './components/PageHeader';
import SearchBar from './components/SearchBar';
import ItemsTable from './components/ItemsTable';
import CreateItemDialog from './components/CreateItemDialog';
import ConfirmDialog from './components/ConfirmDialog';
import { GetItems, UpdateItem, DeleteItem, CreateItems } from '@/lib/items';

interface Item {
  id: string;
  name: string;
  description: string;
  status: '已上架' | '未上架';
  updatedAt: string;
}

interface ApiItem {
  propsId: string;
  propsName: string;
  view: boolean;
  description: string;
  modifiedDate: string;
}

export default function ItemsPage() {
  const [items, setItems] = useState<Item[]>([]);
  const [searchId, setSearchId] = useState('');
  const [createDialogOpen, setCreateDialogOpen] = useState(false);
  const [loading, setLoading] = useState(true);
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

  // Fetch items on component mount
  useEffect(() => {
    fetchItems();
  }, []);

  const fetchItems = async () => {
    try {
      setLoading(true);
      const response = await GetItems();

      if (response.statusCode === 1 && response.data) {
        const transformedItems: Item[] = response.data.data.map((item: ApiItem) => ({
          id: item.propsId,
          name: item.propsName,
          description: item.description,
          status: item.view ? '已上架' : '未上架',
          updatedAt: new Date(item.modifiedDate).toLocaleString('zh-TW', {
            year: 'numeric',
            month: '2-digit',
            day: '2-digit',
            hour: '2-digit',
            minute: '2-digit',
            second: '2-digit',
            hour12: false
          }).replace(/\//g, '-')
        }));
        setItems(transformedItems);
      }
    } catch (error) {
      console.error('Failed to fetch items:', error);
      // Optionally show error dialog to user
    } finally {
      setLoading(false);
    }
  };

  const filteredItems = items.filter(item =>
    item.id.toLowerCase().includes(searchId.toLowerCase())
  );

  const handleCreateItem = async (newItem: {
    name: string;
    description: string;
    currency: 'GOLD' | 'DIAMOND';
    price: number;
  }) => {
    try {
      // Call API to create item
      const response = await CreateItems([{
        propsName: newItem.name,
        description: newItem.description,
        currency: newItem.currency,
        price: newItem.price
      }]);

      console.log('創建道具成功:', response);

      // Refresh items list after creation
      await fetchItems();
      setCreateDialogOpen(false);
    } catch (error) {
      console.error('創建道具失敗:', error);
      // Optionally show error dialog
    }
  };

  const handleUpdateItem = async (id: string, name: string, description: string) => {
    setConfirmDialog({
      isOpen: true,
      title: '確認儲存',
      message: `確定要儲存對道具 ${id} 的修改嗎？`,
      type: 'success',
      onConfirm: async () => {
        try {
          const response = await UpdateItem(id, name, description);

          if (response.statusCode === 1) {
            // Update local state with response data
            const updatedAt = new Date(response.data.modifiedDate).toLocaleString('zh-TW', {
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
                ? {
                    ...item,
                    name: response.data.propsName,
                    description: response.data.description,
                    updatedAt,
                    status: response.data.view ? '已上架' : '未上架'
                  }
                : item
            ));
            console.log('更新道具成功:', response.data);
          }
        } catch (error) {
          console.error('更新道具失敗:', error);
          // Optionally show error dialog
        } finally {
          setConfirmDialog({ ...confirmDialog, isOpen: false });
        }
      }
    });
  };

  const handleDeleteItem = (id: string) => {
    setConfirmDialog({
      isOpen: true,
      title: '確認刪除',
      message: `確定要刪除道具 ${id} 嗎？此操作無法復原。`,
      type: 'danger',
      onConfirm: async () => {
        try {
          await DeleteItem(id);
          setItems(items.filter(item => item.id !== id));
          console.log('刪除道具成功:', id);
        } catch (error) {
          console.error('刪除道具失敗:', error);
          // Optionally show error dialog
        } finally {
          setConfirmDialog({ ...confirmDialog, isOpen: false });
        }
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
          {loading ? (
            <div className="text-center text-gray-400 py-8">載入中...</div>
          ) : (
            <ItemsTable
              items={filteredItems}
              onUpdateItem={handleUpdateItem}
              onDeleteItem={handleDeleteItem}
            />
          )}
        </div>
      </div>
    </div>
  );
}
