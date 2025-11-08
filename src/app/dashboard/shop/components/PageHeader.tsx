import { ShoppingCart } from 'lucide-react';

export default function PageHeader() {
  return (
    <div className="flex items-center justify-between mb-6">
      <div className="flex items-center gap-3">
        <div className="p-3 bg-purple-600 rounded-lg shadow-lg">
          <ShoppingCart className="w-6 h-6 text-white" />
        </div>
        <div>
          <h1 className="text-3xl font-bold text-white">商城管理</h1>
          <p className="text-gray-400 mt-1">管理商城道具與定價</p>
        </div>
      </div>
    </div>
  );
}

