import { Package, Plus } from 'lucide-react';

interface PageHeaderProps {
  onCreateClick: () => void;
}

export default function PageHeader({ onCreateClick }: PageHeaderProps) {
  return (
    <div className="flex items-center justify-between mb-6">
      <div className="flex items-center gap-3">
        <div className="p-3 bg-blue-600 rounded-lg shadow-lg">
          <Package className="w-6 h-6 text-white" />
        </div>
        <div>
          <h1 className="text-3xl font-bold text-white">道具管理</h1>
          <p className="text-gray-400 mt-1">管理所有遊戲道具</p>
        </div>
      </div>

      <div className="flex items-center space-x-3">
        <button
          onClick={onCreateClick}
          className="flex items-center space-x-2 px-6 py-3 bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-500 hover:to-blue-600 text-white rounded-xl transition-all duration-300 font-semibold shadow-lg shadow-blue-900/30 hover:shadow-blue-500/40 hover:scale-105 transform border border-blue-500/30 hover:border-blue-400/50"
        >
          <Plus className="w-5 h-5" />
          <span>創建道具</span>
        </button>
      </div>
    </div>
  );
}
