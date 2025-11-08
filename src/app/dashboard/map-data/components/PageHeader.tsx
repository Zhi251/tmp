import { Map, Upload, Download } from 'lucide-react';

interface PageHeaderProps {
  selectedCount: number;
  onUploadClick: () => void;
  onBatchDownload: () => void;
}

export default function PageHeader({ selectedCount, onUploadClick, onBatchDownload }: PageHeaderProps) {
  return (
    <div className="mb-8">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="p-3 bg-purple-600 rounded-lg shadow-lg">
            <Map className="w-6 h-6 text-white" />
          </div>
          <div>
            <h1 className="text-3xl font-bold text-white">地圖管理</h1>
            <p className="text-gray-400 mt-1">管理所有伺服器地圖</p>
          </div>
        </div>

        <div className="flex items-center space-x-3">
          {/* Batch Download Button */}
          {selectedCount > 0 && (
            <button
              onClick={onBatchDownload}
              className="flex items-center space-x-2 px-6 py-3 bg-gradient-to-r from-green-600 to-green-700 hover:from-green-500 hover:to-green-600 text-white rounded-xl transition-all duration-300 font-semibold shadow-lg shadow-green-900/30 hover:shadow-green-500/40 hover:scale-105 transform border border-green-500/30 hover:border-green-400/50"
            >
              <Download className="w-5 h-5" />
              <span>批量下載 ({selectedCount})</span>
            </button>
          )}

          {/* Upload Button */}
          <button
            onClick={onUploadClick}
            className="flex items-center space-x-2 px-6 py-3 bg-gradient-to-r from-purple-600 to-purple-700 hover:from-purple-500 hover:to-purple-600 text-white rounded-xl transition-all duration-300 font-semibold shadow-lg shadow-purple-900/30 hover:shadow-purple-500/40 hover:scale-105 transform border border-purple-500/30 hover:border-purple-400/50"
          >
            <Upload className="w-5 h-5" />
            <span>上傳地圖</span>
          </button>
        </div>
      </div>
    </div>
  );
}

