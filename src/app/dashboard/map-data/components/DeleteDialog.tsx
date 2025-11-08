'use client'

import { AlertTriangle } from 'lucide-react';

interface MapData {
  id: string;
}

interface DeleteDialogProps {
  isOpen: boolean;
  selectedMap: MapData | null;
  onClose: () => void;
  onConfirm: () => void;
}

export default function DeleteDialog({ isOpen, selectedMap, onClose, onConfirm }: DeleteDialogProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/70 backdrop-blur-md flex items-center justify-center z-50 p-4 animate-in fade-in duration-200">
      <div className="bg-gradient-to-br from-gray-900 via-gray-900 to-gray-800 rounded-2xl shadow-2xl border-2 border-gray-700 max-w-md w-full transform transition-all animate-in zoom-in-95 duration-300">
        <div className="p-6">
          <div className="flex items-center space-x-3 mb-6">
            <div className="p-3 bg-gradient-to-br from-red-600/30 to-red-700/20 rounded-xl ring-4 ring-red-600/20 border border-red-500/30">
              <AlertTriangle className="w-6 h-6 text-red-400" />
            </div>
            <h3 className="text-xl font-bold text-white">確認刪除地圖</h3>
          </div>
          <div className="mb-6">
            <p className="text-gray-300 mb-4 leading-relaxed">確定要刪除以下地圖嗎？此操作無法復原！</p>
            {selectedMap && (
              <div className="bg-gradient-to-br from-gray-800/80 to-gray-900/80 rounded-xl p-4 border-2 border-gray-700/50 backdrop-blur-sm">
                <p className="text-sm text-gray-400 mb-2 font-medium">地圖 ID</p>
                <code className="text-sm text-blue-300 font-mono break-all block bg-gray-900/70 p-3 rounded-lg border border-gray-700/50">
                  {selectedMap.id}
                </code>
              </div>
            )}
          </div>
          <div className="flex space-x-3">
            <button
              onClick={onClose}
              className="flex-1 px-4 py-3 bg-gradient-to-r from-gray-700 to-gray-800 hover:from-gray-600 hover:to-gray-700 text-white rounded-xl transition-all font-semibold shadow-lg hover:shadow-xl transform hover:scale-105 border border-gray-600 hover:border-gray-500"
            >
              取消
            </button>
            <button
              onClick={onConfirm}
              className="flex-1 px-4 py-3 bg-gradient-to-r from-red-600 to-red-700 hover:from-red-500 hover:to-red-600 text-white rounded-xl transition-all font-semibold shadow-lg shadow-red-500/30 hover:shadow-red-500/50 transform hover:scale-105 border border-red-500/30 hover:border-red-400/50"
            >
              確認刪除
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

