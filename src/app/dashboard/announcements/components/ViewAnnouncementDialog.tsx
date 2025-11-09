'use client'

import { useState } from 'react';
import { X, Calendar, User, FileText, Edit2, Save, XCircle } from 'lucide-react';

interface Announcement {
  id: string;
  title: string;
  content: string;
  createdDate: string;
  modifiedDate: string;
  publisherId: string;
}

interface ViewAnnouncementDialogProps {
  isOpen: boolean;
  announcement: Announcement | null;
  onClose: () => void;
  onUpdate?: (id: string, title: string, content: string) => void;
}

export default function ViewAnnouncementDialog({
  isOpen,
  announcement,
  onClose,
  onUpdate
}: ViewAnnouncementDialogProps) {
  const [isEditingTitle, setIsEditingTitle] = useState(false);
  const [isEditingContent, setIsEditingContent] = useState(false);
  const [editedTitle, setEditedTitle] = useState('');
  const [editedContent, setEditedContent] = useState('');

  if (!isOpen || !announcement) return null;

  const handleTitleClick = () => {
    setEditedTitle(announcement.title);
    setIsEditingTitle(true);
  };

  const handleContentClick = () => {
    setEditedContent(announcement.content);
    setIsEditingContent(true);
  };

  const handleSave = () => {
    if (onUpdate && (isEditingTitle || isEditingContent)) {
      const finalTitle = isEditingTitle ? editedTitle : announcement.title;
      const finalContent = isEditingContent ? editedContent : announcement.content;
      onUpdate(announcement.id, finalTitle, finalContent);
      setIsEditingTitle(false);
      setIsEditingContent(false);
    }
  };

  const handleCancel = () => {
    setIsEditingTitle(false);
    setIsEditingContent(false);
    setEditedTitle('');
    setEditedContent('');
  };

  const isEditing = isEditingTitle || isEditingContent;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm">
      <div className="bg-gradient-to-br from-gray-900 via-gray-900 to-gray-800 rounded-2xl shadow-2xl border-2 border-gray-700/50 max-w-2xl w-full overflow-hidden">
        {/* Header */}
        <div className="bg-gradient-to-r from-indigo-900/50 via-indigo-800/50 to-purple-900/50 px-6 py-4 border-b border-indigo-500/30 flex items-center justify-between">
          <h3 className="text-xl font-bold text-white">公告詳情</h3>
          <button
            onClick={onClose}
            className="p-2 hover:bg-white/10 rounded-lg transition-colors"
          >
            <X className="w-5 h-5 text-gray-300" />
          </button>
        </div>

        {/* Body */}
        <div className="p-6 space-y-5">
          {/* ID */}
          <div>
            <label className="text-sm font-semibold text-gray-400 mb-2 block">公告 ID</label>
            <code className="inline-flex items-center px-3.5 py-2 text-sm text-indigo-300 bg-gray-800/60 rounded-lg font-mono border border-gray-700/50">
              {announcement.id}
            </code>
          </div>

          {/* Title */}
          <div>
            <label className="text-sm font-semibold text-gray-400 mb-2 flex items-center gap-2">
              <FileText className="w-4 h-4" />
              標題
              {!isEditingTitle && (
                <button
                  onClick={handleTitleClick}
                  className="ml-auto p-1 hover:bg-gray-700/50 rounded transition-colors group"
                  title="編輯標題"
                >
                  <Edit2 className="w-4 h-4 text-gray-500 group-hover:text-indigo-400" />
                </button>
              )}
            </label>
            {isEditingTitle ? (
              <input
                type="text"
                value={editedTitle}
                onChange={(e) => setEditedTitle(e.target.value)}
                className="w-full bg-gray-800 text-white text-lg font-semibold px-4 py-2 rounded-lg border-2 border-indigo-500 focus:border-indigo-400 focus:outline-none"
                autoFocus
              />
            ) : (
              <p
                onClick={handleTitleClick}
                className="text-white text-lg font-semibold cursor-pointer hover:text-indigo-300 transition-colors py-2"
              >
                {announcement.title}
              </p>
            )}
          </div>

          {/* Content */}
          <div>
            <label className="text-sm font-semibold text-gray-400 mb-2 flex items-center gap-2">
              內容
              {!isEditingContent && (
                <button
                  onClick={handleContentClick}
                  className="ml-auto p-1 hover:bg-gray-700/50 rounded transition-colors group"
                  title="編輯內容"
                >
                  <Edit2 className="w-4 h-4 text-gray-500 group-hover:text-indigo-400" />
                </button>
              )}
            </label>
            {isEditingContent ? (
              <textarea
                value={editedContent}
                onChange={(e) => setEditedContent(e.target.value)}
                className="w-full bg-gray-800 text-gray-300 px-4 py-3 rounded-lg border-2 border-indigo-500 focus:border-indigo-400 focus:outline-none min-h-[200px] resize-y"
                autoFocus
              />
            ) : (
              <div
                onClick={handleContentClick}
                className="bg-gray-800/50 border border-gray-700/50 rounded-lg p-4 max-h-64 overflow-y-auto cursor-pointer hover:border-indigo-500/50 transition-colors"
              >
                <p className="text-gray-300 whitespace-pre-wrap leading-relaxed">{announcement.content}</p>
              </div>
            )}
          </div>

          {/* Publisher ID */}
          <div>
            <label className="text-sm font-semibold text-gray-400 mb-2 flex items-center gap-2">
              <User className="w-4 h-4" />
              發布人 ID
            </label>
            <code className="inline-flex items-center px-3.5 py-2 text-sm text-green-300 bg-gray-800/60 rounded-lg font-mono border border-gray-700/50">
              {announcement.publisherId}
            </code>
          </div>

          {/* Dates */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-sm font-semibold text-gray-400 mb-2 flex items-center gap-2">
                <Calendar className="w-4 h-4" />
                創建時間
              </label>
              <p className="text-gray-300 text-sm">{announcement.createdDate}</p>
            </div>
            <div>
              <label className="text-sm font-semibold text-gray-400 mb-2 flex items-center gap-2">
                <Calendar className="w-4 h-4" />
                修改時間
              </label>
              <p className="text-gray-300 text-sm">{announcement.modifiedDate}</p>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="bg-gray-900/50 px-6 py-4 border-t border-gray-700/50 flex justify-end gap-3">
          {isEditing ? (
            <>
              <button
                onClick={handleCancel}
                className="px-6 py-2.5 bg-gray-700 hover:bg-gray-600 text-white rounded-lg transition-all duration-300 font-semibold border border-gray-600 hover:border-gray-500 flex items-center gap-2"
              >
                <XCircle className="w-4 h-4" />
                取消
              </button>
              <button
                onClick={handleSave}
                className="px-6 py-2.5 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white rounded-lg transition-all duration-300 font-semibold shadow-lg hover:shadow-indigo-500/50 flex items-center gap-2"
              >
                <Save className="w-4 h-4" />
                儲存
              </button>
            </>
          ) : (
            <button
              onClick={onClose}
              className="px-6 py-2.5 bg-gray-700 hover:bg-gray-600 text-white rounded-lg transition-all duration-300 font-semibold border border-gray-600 hover:border-gray-500"
            >
              關閉
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
