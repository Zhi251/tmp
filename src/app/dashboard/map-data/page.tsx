'use client'

import { useState, useEffect } from 'react';
import { Map, Search } from 'lucide-react';
import UploadMapDialog from './components/uploadmap';
import StatsCard from './components/card';
import SearchBar from './components/SearchBar';
import MapTable from './components/MapTable';
import DeleteDialog from './components/DeleteDialog';
import PageHeader from './components/PageHeader';
import UploadSuccessDialog from './components/UploadSuccessDialog';
import DeleteSuccessDialog from './components/DeleteSuccessDialog';
import { GetAllMaps, DeleteMap, UploadMaps, DownloadSingleMap, BatchDownloadMaps } from '@/lib/map_data';

interface MapData {
  id: string;
  mapname?: string;
}

export default function MapDataPage() {
  const [maps, setMaps] = useState<MapData[]>([]);
  const [searchId, setSearchId] = useState('');
  const [dialogOpen, setDialogOpen] = useState(false);
  const [uploadDialogOpen, setUploadDialogOpen] = useState(false);
  const [uploadSuccessDialogOpen, setUploadSuccessDialogOpen] = useState(false);
  const [deleteSuccessDialogOpen, setDeleteSuccessDialogOpen] = useState(false);
  const [selectedMap, setSelectedMap] = useState<MapData | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [selectedMapIds, setSelectedMapIds] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [uploadResult, setUploadResult] = useState<{
    successCount: number;
    failCount: number;
    failedMaps: Array<{ name: string; errorMessage: string | null }>;
  }>({ successCount: 0, failCount: 0, failedMaps: [] });
  const [deletedMapName, setDeletedMapName] = useState('');

  // Fetch maps on component mount
  useEffect(() => {
    fetchMaps();
  }, []);

  const fetchMaps = async () => {
    try {
      setLoading(true);
      const response = await GetAllMaps();
      if (response.statusCode === 1) {
        setMaps(response.data.data);
        setError(null);
      } else {
        setError('獲取地圖資料失敗');
      }
    } catch (error) {
      console.error('獲取地圖失敗:', error);
      setError('無法連接到伺服器');
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteClick = (map: MapData) => {
    setSelectedMap(map);
    setDialogOpen(true);
  };

  const handleConfirmDelete = async () => {
    if (selectedMap) {
      try {
        await DeleteMap(selectedMap.id);
        setMaps(maps.filter(map => map.id !== selectedMap.id));
        console.log(`刪除地圖 ${selectedMap.id}`);
        setDialogOpen(false);

        // Show success dialog
        setDeletedMapName(selectedMap.mapname || selectedMap.id);
        setDeleteSuccessDialogOpen(true);

        setSelectedMap(null);
      } catch (error) {
        console.error('刪除地圖失敗:', error);
        alert('刪除地圖失敗：無法連接到伺服器');
      }
    }
  };

  const handleDownload = async (map: MapData) => {
    try {
      await DownloadSingleMap(map.id);
      console.log(`下載地圖 ${map.id}`);
    } catch (error) {
      console.error('下載地圖失敗:', error);
      alert('下載地圖失敗：無法連接到伺服器或解壓縮失敗');
    }
  };

  const handleCopyId = async (id: string) => {
    try {
      await navigator.clipboard.writeText(id);
      setCopiedId(id);
      setTimeout(() => setCopiedId(null), 2000);
    } catch (err) {
      console.error('複製失敗:', err);
    }
  };

  const handleUploadSuccess = async (files: File[]) => {
    try {
      const response = await UploadMaps(files);

      if (response.statuscode === 1) {
        // Refresh the map list after successful upload
        await fetchMaps();

        const successCount = response.data.data.filter(item => item.success).length;
        const failCount = response.data.data.filter(item => !item.success).length;
        const failedMaps = response.data.data
          .filter(item => !item.success)
          .map(item => ({ name: item.name, errorMessage: item.errorMessage }));

        // Set upload result and show success dialog
        setUploadResult({ successCount, failCount, failedMaps });
        setUploadSuccessDialogOpen(true);
      }
    } catch (error) {
      console.error('上傳地圖失敗:', error);
      alert('上傳地圖失敗：無法連接到伺服器');
    }
  };

  const handleCheckboxChange = (mapId: string) => {
    setSelectedMapIds(prev => {
      if (prev.includes(mapId)) {
        return prev.filter(id => id !== mapId);
      } else {
        return [...prev, mapId];
      }
    });
  };

  const handleSelectAll = () => {
    if (selectedMapIds.length === filteredMaps.length) {
      setSelectedMapIds([]);
    } else {
      setSelectedMapIds(filteredMaps.map(m => m.id));
    }
  };

  const handleBatchDownload = async () => {
    if (selectedMapIds.length === 0) {
      alert('請至少選擇一個地圖');
      return;
    }

    try {
      console.log(`批量下載 ${selectedMapIds.length} 個地圖`);
      await BatchDownloadMaps(selectedMapIds);

      // 下載完成後清除選擇
      setSelectedMapIds([]);
    } catch (error) {
      console.error('批量下載失敗:', error);
      alert('批量下載地圖失敗：無法連接到伺服器或解壓縮失敗');
    }
  };

  // 根據搜尋條件過濾地圖
  const filteredMaps = maps.filter(map =>
    map.id.toLowerCase().includes(searchId.toLowerCase()) ||
    (map.mapname && map.mapname.toLowerCase().includes(searchId.toLowerCase()))
  );

  // Loading state
  if (loading) {
    return (
      <div className="p-6 space-y-6">
        <div className="flex items-center justify-center h-96">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-500 mx-auto mb-4"></div>
            <p className="text-gray-400">載入中...</p>
          </div>
        </div>
      </div>
    );
  }

  // Error state
  if (error) {
    return (
      <div className="p-6 space-y-6">
        <div className="flex items-center justify-center h-96">
          <div className="text-center">
            <div className="text-red-500 text-lg font-semibold mb-2">{error}</div>
            <button
              onClick={() => window.location.reload()}
              className="px-4 py-2 bg-purple-600 hover:bg-purple-700 text-white rounded-lg transition-colors"
            >
              重新載入
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="p-6 space-y-6">
      {/* Header Section */}
      <PageHeader
        selectedCount={selectedMapIds.length}
        onUploadClick={() => setUploadDialogOpen(true)}
        onBatchDownload={handleBatchDownload}
      />

      {/* Stats Bar */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
        <StatsCard
          title="總地圖數"
          value={maps.length}
          icon={Map}
          colorFrom="from-purple-600"
          colorTo="to-purple-700"
          borderColor="border-purple-500/30"
          hoverShadow="hover:shadow-purple-500/20"
        />
        <StatsCard
          title="搜尋結果"
          value={filteredMaps.length}
          icon={Search}
          colorFrom="from-blue-600"
          colorTo="to-blue-700"
          borderColor="border-blue-500/30"
          hoverShadow="hover:shadow-blue-500/20"
        />
      </div>

      {/* Search Bar */}
      <SearchBar
        searchId={searchId}
        onSearchChange={setSearchId}
      />

      {/* Maps Table */}
      <MapTable
        maps={filteredMaps}
        selectedMapIds={selectedMapIds}
        copiedId={copiedId}
        onSelectAll={handleSelectAll}
        onCheckboxChange={handleCheckboxChange}
        onCopyId={handleCopyId}
        onDownload={handleDownload}
        onDelete={handleDeleteClick}
      />

      {/* Delete Confirmation Dialog */}
      <DeleteDialog
        isOpen={dialogOpen}
        selectedMap={selectedMap}
        onClose={() => {
          setDialogOpen(false);
          setSelectedMap(null);
        }}
        onConfirm={handleConfirmDelete}
      />

      {/* Upload Map Dialog */}
      <UploadMapDialog
        isOpen={uploadDialogOpen}
        onClose={() => setUploadDialogOpen(false)}
        onUploadSuccess={handleUploadSuccess}
      />

      {/* Upload Success Dialog */}
      <UploadSuccessDialog
        isOpen={uploadSuccessDialogOpen}
        onClose={() => setUploadSuccessDialogOpen(false)}
        successCount={uploadResult.successCount}
        failCount={uploadResult.failCount}
        failedMaps={uploadResult.failedMaps}
      />

      {/* Delete Success Dialog */}
      <DeleteSuccessDialog
        isOpen={deleteSuccessDialogOpen}
        onClose={() => setDeleteSuccessDialogOpen(false)}
        mapName={deletedMapName}
      />
    </div>
  );
}
