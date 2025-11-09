import { Megaphone, Plus } from 'lucide-react';

interface PageHeaderProps {
  onCreateClick: () => void;
}

export default function PageHeader({ onCreateClick }: PageHeaderProps) {
  return (
    <div className="flex items-center justify-between mb-6">
      <div className="flex items-center gap-3">
        <div className="p-3 bg-indigo-600 rounded-lg shadow-lg">
          <Megaphone className="w-6 h-6 text-white" />
        </div>
        <div>
          <h1 className="text-3xl font-bold text-white">公告管理</h1>
          <p className="text-gray-400 mt-1">管理所有系統公告</p>
        </div>
      </div>

      <div className="flex items-center space-x-3">
        <button
          onClick={onCreateClick}
          className="flex items-center space-x-2 px-6 py-3 bg-gradient-to-r from-indigo-600 to-indigo-700 hover:from-indigo-500 hover:to-indigo-600 text-white rounded-xl transition-all duration-300 font-semibold shadow-lg shadow-indigo-900/30 hover:shadow-indigo-500/40 hover:scale-105 transform border border-indigo-500/30 hover:border-indigo-400/50"
        >
          <Plus className="w-5 h-5" />
          <span>新增公告</span>
        </button>
      </div>
    </div>
  );
}

