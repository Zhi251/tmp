import { Ticket } from 'lucide-react';

interface PageHeaderProps {
  onCreateClick: () => void;
}

export default function PageHeader({ onCreateClick }: PageHeaderProps) {
  return (
    <div className="flex items-center justify-between mb-6">
      <div className="flex items-center gap-3">
        <div className="p-3 bg-purple-600 rounded-lg shadow-lg">
          <Ticket className="w-6 h-6 text-white" />
        </div>
        <div>
          <h1 className="text-3xl font-bold text-white">序號管理</h1>
          <p className="text-gray-400 mt-1">管理兌換序號與鑽石數量</p>
        </div>
      </div>
      <button
        onClick={onCreateClick}
        className="px-5 py-2.5 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-500 hover:to-pink-500 text-white rounded-lg transition-all duration-300 font-semibold shadow-lg hover:shadow-purple-500/50 border border-purple-400/30"
      >
        + 新增序號
      </button>
    </div>
  );
}

