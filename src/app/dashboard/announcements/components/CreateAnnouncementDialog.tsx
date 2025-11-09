'use client'

import { useState } from 'react';
import { X, FileText, AlignLeft } from 'lucide-react';

interface CreateAnnouncementDialogProps {
  isOpen: boolean;
  onClose: () => void;
  onCreate: (title: string, content: string) => void;
}

export default function CreateAnnouncementDialog({
  isOpen,
  onClose,
  onCreate
}: CreateAnnouncementDialogProps) {
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');

  if (!isOpen) return null;

  const handleSubmit = () => {
    if (title.trim() && content.trim()) {
      onCreate(title.trim(), content.trim());
      setTitle('');
      setContent('');
    }
  };

  const handleClose = () => {
    setTitle('');
    setContent('');
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm">
      <div className="bg-gradient-to-br from-gray-900 via-gray-900 to-gray-800 rounded-2xl shadow-2xl border-2 border-gray-700/50 max-w-2xl w-full overflow-hidden">
        {/* Header */}
        <div className="bg-gradient-to-r from-indigo-900/50 via-indigo-800/50 to-purple-900/50 px-6 py-4 border-b border-indigo-500/30 flex items-center justify-between">
          <h3 className="text-xl font-bold text-white">新增公告</h3>
          <button
            onClick={handleClose}
            className="p-2 hover:bg-white/10 rounded-lg transition-colors"
          >
            <X className="w-5 h-5 text-gray-300" />
          </button>
        </div>

        {/* Body */}
        <div className="p-6 space-y-5">
          {/* Title */}
          <div>
            <label className="text-sm font-semibold text-gray-300 mb-2 flex items-center gap-2">
              <FileText className="w-4 h-4" />
              標題 <span className="text-red-400">*</span>
            </label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="請輸入公告標題"
              className="w-full bg-gray-800/50 border border-gray-700 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all"
            />
          </div>

          {/* Content */}
          <div>
            <label className="text-sm font-semibold text-gray-300 mb-2 flex items-center gap-2">
              <AlignLeft className="w-4 h-4" />
              內容 <span className="text-red-400">*</span>
            </label>
            <textarea
              value={content}
              onChange={(e) => setContent(e.target.value)}
              placeholder="請輸入公告內容"
              rows={8}
              className="w-full bg-gray-800/50 border border-gray-700 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all resize-none"
            />
          </div>
        </div>

        {/* Footer */}
        <div className="bg-gray-900/50 px-6 py-4 border-t border-gray-700/50 flex justify-end space-x-3">
          <button
            onClick={handleClose}
            className="px-5 py-2.5 bg-gray-700 hover:bg-gray-600 text-white rounded-lg transition-all duration-300 font-semibold border border-gray-600 hover:border-gray-500"
          >
            取消
          </button>
          <button
            onClick={handleSubmit}
            disabled={!title.trim() || !content.trim()}
            className="px-5 py-2.5 bg-gradient-to-r from-indigo-600 to-indigo-700 hover:from-indigo-500 hover:to-indigo-600 text-white rounded-lg transition-all duration-300 font-semibold shadow-lg shadow-indigo-900/30 hover:shadow-indigo-500/40 border border-indigo-500/30 hover:border-indigo-400/50 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:from-indigo-600 disabled:hover:to-indigo-700"
          >
            新增
          </button>
        </div>
      </div>
    </div>
  );
}

