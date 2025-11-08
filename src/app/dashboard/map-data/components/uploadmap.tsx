'use client'

import { useState } from 'react';
import { Upload, X, FileText } from 'lucide-react';

interface UploadMapDialogProps {
  isOpen: boolean;
  onClose: () => void;
  onUploadSuccess: (count: number) => void;
}

export default function UploadMapDialog({ isOpen, onClose, onUploadSuccess }: UploadMapDialogProps) {
  const [selectedFiles, setSelectedFiles] = useState<File[]>([]);

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files && files.length > 0) {
      const txtFiles = Array.from(files).filter(file => file.name.toLowerCase().endsWith('.txt'));
      setSelectedFiles(txtFiles);

      if (txtFiles.length < files.length) {
        alert('只有 .txt 格式的檔案會被加入上傳列表');
      }
    }
  };

  const handleDragOver = (e: React.DragEvent<HTMLLabelElement>) => {
    e.preventDefault();
    e.stopPropagation();
  };

  const handleDrop = (e: React.DragEvent<HTMLLabelElement>) => {
    e.preventDefault();
    e.stopPropagation();

    const files = e.dataTransfer.files;
    if (files && files.length > 0) {
      const txtFiles = Array.from(files).filter(file => file.name.toLowerCase().endsWith('.txt'));
      setSelectedFiles(prev => [...prev, ...txtFiles]);

      if (txtFiles.length < files.length) {
        alert('只有 .txt 格式的檔案會被加入上傳列表');
      }
    }
  };

  const handleRemoveFile = (index: number) => {
    setSelectedFiles(prev => prev.filter((_, i) => i !== index));
  };

  const handleUploadConfirm = () => {
    if (selectedFiles.length > 0) {
      // 實際上傳邏輯
      console.log(`批量上傳 ${selectedFiles.length} 個地圖檔案`);

      const fileList = selectedFiles.map(f => f.name).join('\n');
      alert(`成功上傳 ${selectedFiles.length} 個地圖！\n\n檔案列表：\n${fileList}\n\n已生成 ${selectedFiles.length} 個新地圖 ID`);

      // 通知父元件上傳成功
      onUploadSuccess(selectedFiles.length);

      // 關閉對話框並清除選擇的檔案
      handleClose();
    }
  };

  const handleClose = () => {
    setSelectedFiles([]);
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/70 backdrop-blur-md flex items-center justify-center z-50 p-4 animate-in fade-in duration-200">
      <div className="bg-gradient-to-br from-gray-900 via-gray-900 to-gray-800 rounded-2xl shadow-2xl border-2 border-gray-700 max-w-2xl w-full transform transition-all animate-in zoom-in-95 duration-300">
        <div className="p-6">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center space-x-3">
              <div className="p-3 bg-gradient-to-br from-purple-600/30 to-purple-700/20 rounded-xl ring-4 ring-purple-600/20 border border-purple-500/30">
                <Upload className="w-6 h-6 text-purple-400" />
              </div>
              <h3 className="text-xl font-bold text-white">批量上傳地圖</h3>
            </div>
            <button
              onClick={handleClose}
              className="p-2 hover:bg-gray-700 rounded-lg transition-colors"
            >
              <X className="w-5 h-5 text-gray-400 hover:text-white" />
            </button>
          </div>

          <div className="mb-6">
            <p className="text-gray-300 mb-4 leading-relaxed">請選擇要上傳的地圖檔案（支援多選）</p>

            {/* File Upload Area */}
            <div className="relative">
              <input
                type="file"
                id="mapFile"
                onChange={handleFileSelect}
                className="hidden"
                accept=".txt"
                multiple
              />
              <label
                htmlFor="mapFile"
                className="block cursor-pointer"
                onDragOver={handleDragOver}
                onDrop={handleDrop}
              >
                <div className="bg-gradient-to-br from-gray-800/80 to-gray-900/80 rounded-xl p-8 border-2 border-dashed border-gray-600 hover:border-purple-500/50 transition-all duration-300 text-center backdrop-blur-sm group">
                  <Upload className="w-12 h-12 text-gray-500 group-hover:text-purple-400 mx-auto mb-3 transition-colors" />
                  <p className="text-gray-400 group-hover:text-gray-300 transition-colors">
                    點擊選擇檔案或拖曳至此處
                    <br />
                    <span className="text-sm text-gray-500">只支援 .txt 格式，可一次選擇多個檔案</span>
                  </p>
                </div>
              </label>
            </div>

            {/* Selected Files List */}
            {selectedFiles.length > 0 && (
              <div className="mt-4 space-y-2 max-h-64 overflow-y-auto">
                <div className="flex items-center justify-between mb-2 pb-2 border-b border-gray-700">
                  <p className="text-sm text-gray-400">
                    已選擇 <span className="text-purple-400 font-semibold">{selectedFiles.length}</span> 個檔案
                  </p>
                  <button
                    onClick={() => setSelectedFiles([])}
                    className="text-xs text-red-400 hover:text-red-300 transition-colors"
                  >
                    清空所有
                  </button>
                </div>

                {selectedFiles.map((file, index) => (
                  <div
                    key={index}
                    className="bg-gradient-to-br from-purple-900/20 to-blue-900/20 rounded-lg p-3 border border-purple-500/30 hover:border-purple-400/50 transition-all group"
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-3 flex-1 min-w-0">
                        <div className="p-2 bg-purple-500/20 rounded-lg">
                          <FileText className="w-4 h-4 text-purple-400" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-sm text-gray-300 truncate font-medium">
                            {file.name}
                          </p>
                          <p className="text-xs text-gray-500">
                            {(file.size / 1024).toFixed(2)} KB
                          </p>
                        </div>
                      </div>
                      <button
                        onClick={() => handleRemoveFile(index)}
                        className="ml-2 p-1.5 text-red-400 hover:text-red-300 hover:bg-red-900/20 rounded-lg transition-all"
                        title="移除此檔案"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="flex space-x-3">
            <button
              onClick={handleClose}
              className="flex-1 px-4 py-3 bg-gradient-to-r from-gray-700 to-gray-800 hover:from-gray-600 hover:to-gray-700 text-white rounded-xl transition-all font-semibold shadow-lg hover:shadow-xl transform hover:scale-105 border border-gray-600 hover:border-gray-500"
            >
              取消
            </button>
            <button
              onClick={handleUploadConfirm}
              disabled={selectedFiles.length === 0}
              className={`flex-1 px-4 py-3 bg-gradient-to-r rounded-xl transition-all font-semibold shadow-lg transform border ${
                selectedFiles.length > 0
                  ? 'from-purple-600 to-purple-700 hover:from-purple-500 hover:to-purple-600 text-white shadow-purple-500/30 hover:shadow-purple-500/50 hover:scale-105 border-purple-500/30 hover:border-purple-400/50'
                  : 'from-gray-700 to-gray-800 text-gray-500 cursor-not-allowed border-gray-700'
              }`}
            >
              確認上傳 {selectedFiles.length > 0 && `(${selectedFiles.length})`}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

