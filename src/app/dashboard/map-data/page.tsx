'use client'

import { useState } from 'react';
import { Map, Search } from 'lucide-react';
import UploadMapDialog from './components/uploadmap';
import StatsCard from './components/card';
import SearchBar from './components/SearchBar';
import MapTable from './components/MapTable';
import DeleteDialog from './components/DeleteDialog';
import PageHeader from './components/PageHeader';

interface MapData {
  id: string;
}

export default function MapDataPage() {
  const [maps, setMaps] = useState<MapData[]>([
    { id: '5da19e38-d747-483d-a766-11e5eb92a629' },
    { id: 'a3f2c4b8-9e12-4d3a-8f7e-2c1b5a8d9e3f' },
    { id: '7c8d9e4f-1a2b-3c4d-5e6f-7a8b9c0d1e2f' },
    { id: 'b4e5f6a7-8c9d-0e1f-2a3b-4c5d6e7f8a9b' },
  ]);

  const [searchId, setSearchId] = useState('');
  const [dialogOpen, setDialogOpen] = useState(false);
  const [uploadDialogOpen, setUploadDialogOpen] = useState(false);
  const [selectedMap, setSelectedMap] = useState<MapData | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [selectedMapIds, setSelectedMapIds] = useState<string[]>([]);

  const handleDeleteClick = (map: MapData) => {
    setSelectedMap(map);
    setDialogOpen(true);
  };

  const handleConfirmDelete = () => {
    if (selectedMap) {
      setMaps(maps.filter(map => map.id !== selectedMap.id));
      console.log(`刪除地圖 ${selectedMap.id}`);
      setDialogOpen(false);
      setSelectedMap(null);
    }
  };

  const handleDownload = (map: MapData) => {
    // 實際下載邏輯
    console.log(`下載地圖 ${map.id}`);
    alert(`開始下載地圖: ${map.id}`);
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

  const handleUploadSuccess = (count: number) => {
    // 為每個檔案生成新地圖 ID
    const newMaps: MapData[] = Array.from({ length: count }, () => ({
      id: crypto.randomUUID()
    }));

    setMaps([...maps, ...newMaps]);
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

  const handleBatchDownload = () => {
    if (selectedMapIds.length === 0) {
      alert('請至少選擇一個地圖');
      return;
    }

    // 實際批量下載邏輯
    console.log(`批量下載 ${selectedMapIds.length} 個地圖`);
    const selectedMapsInfo = maps
      .filter(m => selectedMapIds.includes(m.id))
      .map(m => m.id)
      .join('\n');

    alert(`開始批量下載 ${selectedMapIds.length} 個地圖：\n\n${selectedMapsInfo}`);

    // 下載完成後清除選擇
    setSelectedMapIds([]);
  };

  // 根據搜尋條件過濾地圖
  const filteredMaps = maps.filter(map =>
    map.id.toLowerCase().includes(searchId.toLowerCase())
  );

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
    </div>
  );
}
