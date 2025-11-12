import { FileText } from 'lucide-react';

export default function PageHeader() {
  return (
    <div className="flex items-center justify-between mb-6">
      <div className="flex items-center gap-3">
        <div className="p-3 bg-gradient-to-br from-blue-600 to-cyan-600 rounded-lg shadow-lg">
          <FileText className="w-6 h-6 text-white" />
        </div>
        <div>
          <h1 className="text-3xl font-bold text-white">系統日誌</h1>
          <p className="text-gray-400 mt-1">查看所有系統操作記錄</p>
        </div>
      </div>
    </div>
  );
}

