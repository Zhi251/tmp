'use client'

import { useState, useEffect } from 'react';
import PageHeader from './components/PageHeader';
import SearchBar from './components/SearchBar';
import RedemptionTable from './components/RedemptionTable';
import CreateRedemptionDialog from './components/CreateRedemptionDialog';
import ConfirmDialog from './components/ConfirmDialog';
import SuccessDialog from './components/SuccessDialog';
import { GetRedemptionCodes, CreateRedemptionCodes, DeleteRedemptionCode } from '@/lib/redemption';

interface RedemptionCode {
  code: string;
  diamond: number;
}

export default function RedemptionCodePage() {
  const [codes, setCodes] = useState<RedemptionCode[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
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
  const [successDialog, setSuccessDialog] = useState<{
    isOpen: boolean;
    title: string;
    message: string;
  }>({
    isOpen: false,
    title: '',
    message: ''
  });

  // Fetch redemption codes on component mount
  useEffect(() => {
    fetchCodes();
  }, []);

  const fetchCodes = async () => {
    try {
      setLoading(true);
      const response = await GetRedemptionCodes();

      if (response.statusCode === 1 && response.data) {
        const transformedCodes: RedemptionCode[] = response.data.data.map((code) => ({
          code: code.redemptionCode,
          diamond: code.diamond
        }));
        setCodes(transformedCodes);
      }
    } catch (error) {
      console.error('Failed to fetch redemption codes:', error);
    } finally {
      setLoading(false);
    }
  };

  const filteredCodes = codes.filter(code =>
    code.code.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleCreateCode = async (diamond: number, num: number) => {
    try {
      const response = await CreateRedemptionCodes([{ diamond, num }]);

      if (response.statusCode === 1) {
        const createdCodes = response.data?.data.flatMap(item => item.codes) || [];
        setSuccessDialog({
          isOpen: true,
          title: '建立成功',
          message: `成功建立 ${createdCodes.length} 個序號！`
        });
        fetchCodes();
      } else {
        alert('建立序號失敗，請稍後再試');
      }
    } catch (error) {
      console.error('Failed to create redemption code:', error);
      alert('建立序號失敗，請稍後再試');
    }
  };

  const handleDeleteCode = (code: string) => {
    setConfirmDialog({
      isOpen: true,
      title: '確認刪除',
      message: `確定要刪除序號「${code}」嗎？此操作無法復原。`,
      type: 'danger',
      onConfirm: async () => {
        try {
          const response = await DeleteRedemptionCode(code);

          if (response.statusCode === 1) {
            setConfirmDialog(prev => ({ ...prev, isOpen: false }));
            setSuccessDialog({
              isOpen: true,
              title: '刪除成功',
              message: '序號已成功刪除！'
            });
            fetchCodes();
          } else {
            setConfirmDialog(prev => ({ ...prev, isOpen: false }));
            alert('刪除序號失敗，請稍後再試');
          }
        } catch (error) {
          console.error('Failed to delete redemption code:', error);
          setConfirmDialog(prev => ({ ...prev, isOpen: false }));
          alert('刪除序號失敗，請稍後再試');
        }
      }
    });
  };

  return (
    <>
      <ConfirmDialog
        isOpen={confirmDialog.isOpen}
        title={confirmDialog.title}
        message={confirmDialog.message}
        type={confirmDialog.type}
        onConfirm={confirmDialog.onConfirm}
        onCancel={() => setConfirmDialog(prev => ({ ...prev, isOpen: false }))}
      />

      <SuccessDialog
        isOpen={successDialog.isOpen}
        title={successDialog.title}
        message={successDialog.message}
        onClose={() => setSuccessDialog(prev => ({ ...prev, isOpen: false }))}
      />

      <CreateRedemptionDialog
        isOpen={createDialogOpen}
        onClose={() => setCreateDialogOpen(false)}
        onCreate={handleCreateCode}
      />

      <div className="bg-gray-900 rounded-xl shadow-lg border-2 border-gray-800">
        {/* Header */}
        <div className="p-6 border-b border-gray-800">
          <PageHeader onCreateClick={() => setCreateDialogOpen(true)} />

          {/* Search Box */}
          <SearchBar searchQuery={searchQuery} onSearchChange={setSearchQuery} />
        </div>

        {/* Table */}
        <div className="p-6">
          {loading ? (
            <div className="text-center text-gray-400 py-8">載入中...</div>
          ) : (
            <RedemptionTable codes={filteredCodes} onDelete={handleDeleteCode} />
          )}
        </div>
      </div>
    </>
  );
}