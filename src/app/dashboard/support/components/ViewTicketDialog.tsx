'use client'

import { X, MessageSquare, Send, User, Calendar, CheckCircle2, Clock, XCircle, Loader2, Lock } from 'lucide-react';
import { useState, useEffect, useRef } from 'react';

interface Comment {
  id: string;
  ticketId: string;
  userId: string;
  comment: string;
  createdDate: string;
}

interface TicketData {
  id: string;
  userId: string;
  title: string;
  description: string;
  status: 'OPEN' | 'IN_PROGRESS' | 'CLOSE';
  createdDate: string;
  modifiedDate: string;
}

interface ViewTicketDialogProps {
  isOpen: boolean;
  onClose: () => void;
  ticket: TicketData | null;
  comments: Comment[];
  onStatusChange: (ticketId: string, status: 'OPEN' | 'IN_PROGRESS' | 'CLOSE') => void;
  onAddComment: (ticketId: string, comment: string) => void;
  isLoadingComments: boolean;
}

const getStatusConfig = (status: string) => {
  switch (status) {
    case 'OPEN':
      return {
        icon: Clock,
        text: '開啟',
        bgColor: 'bg-yellow-500/20',
        textColor: 'text-yellow-300',
        borderColor: 'border-yellow-500/30'
      };
    case 'IN_PROGRESS':
      return {
        icon: Clock,
        text: '處理中',
        bgColor: 'bg-blue-500/20',
        textColor: 'text-blue-300',
        borderColor: 'border-blue-500/30'
      };
    case 'CLOSE':
      return {
        icon: CheckCircle2,
        text: '已關閉',
        bgColor: 'bg-green-500/20',
        textColor: 'text-green-300',
        borderColor: 'border-green-500/30'
      };
    default:
      return {
        icon: XCircle,
        text: status,
        bgColor: 'bg-gray-500/20',
        textColor: 'text-gray-300',
        borderColor: 'border-gray-500/30'
      };
  }
};

export default function ViewTicketDialog({
  isOpen,
  onClose,
  ticket,
  comments,
  onStatusChange,
  onAddComment,
  isLoadingComments
}: ViewTicketDialogProps) {
  const [newComment, setNewComment] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const commentsEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (commentsEndRef.current) {
      commentsEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [comments]);

  if (!isOpen || !ticket) return null;

  const statusConfig = getStatusConfig(ticket.status);
  const canComment = ticket.status === 'IN_PROGRESS';

  const handleSubmitComment = async () => {
    if (!newComment.trim() || !canComment) return;

    setIsSubmitting(true);
    try {
      await onAddComment(ticket.id, newComment);
      setNewComment('');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleStatusChange = (status: 'OPEN' | 'IN_PROGRESS' | 'CLOSE') => {
    onStatusChange(ticket.id, status);
  };

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 z-50 animate-in fade-in duration-200">
      <div className="bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 rounded-2xl shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-hidden border border-gray-700/50 animate-in zoom-in-95 duration-200">
        {/* Header */}
        <div className="bg-gradient-to-r from-blue-900/50 via-blue-800/50 to-cyan-900/50 px-6 py-5 border-b border-blue-500/30">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="p-2.5 bg-blue-500/20 rounded-lg ring-1 ring-blue-400/30">
                <MessageSquare className="w-6 h-6 text-blue-300" />
              </div>
              <div>
                <h2 className="text-2xl font-bold text-white">工單詳情</h2>
                <p className="text-blue-200 text-sm mt-0.5">ID: {ticket.id.substring(0, 16)}...</p>
              </div>
            </div>
            <button
              onClick={onClose}
              className="p-2 hover:bg-white/10 rounded-lg transition-colors duration-200 text-gray-300 hover:text-white"
            >
              <X className="w-6 h-6" />
            </button>
          </div>
        </div>

        {/* Content */}
        <div className="flex flex-col h-[calc(90vh-120px)]">
          {/* Ticket Info */}
          <div className="px-6 py-5 border-b border-gray-700/50 bg-gradient-to-r from-gray-800/40 to-gray-700/40">
            <div className="space-y-4">
              <div>
                <h3 className="text-xl font-semibold text-white mb-2">{ticket.title}</h3>
                <p className="text-gray-300">{ticket.description}</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="flex items-center space-x-2">
                  <User className="w-4 h-4 text-gray-400" />
                  <div>
                    <p className="text-xs text-gray-400">使用者</p>
                    <p className="text-sm text-gray-200 font-mono">{ticket.userId}</p>
                  </div>
                </div>

                <div className="flex items-center space-x-2">
                  <Calendar className="w-4 h-4 text-gray-400" />
                  <div>
                    <p className="text-xs text-gray-400">建立時間</p>
                    <p className="text-sm text-gray-200">{ticket.createdDate}</p>
                  </div>
                </div>

                <div className="flex items-center space-x-2">
                  <Calendar className="w-4 h-4 text-gray-400" />
                  <div>
                    <p className="text-xs text-gray-400">更新時間</p>
                    <p className="text-sm text-gray-200">{ticket.modifiedDate}</p>
                  </div>
                </div>
              </div>

              {/* Status Buttons */}
              <div>
                <p className="text-xs text-gray-400 mb-2">狀態</p>
                <div className="flex flex-wrap gap-2">
                  <button
                    onClick={() => handleStatusChange('OPEN')}
                    className={`px-4 py-2 rounded-lg border transition-all duration-200 flex items-center space-x-2 ${
                      ticket.status === 'OPEN'
                        ? 'bg-yellow-500/20 border-yellow-500/50 text-yellow-300'
                        : 'bg-gray-700/30 border-gray-600/30 text-gray-400 hover:bg-yellow-500/10 hover:border-yellow-500/30'
                    }`}
                  >
                    <Clock className="w-4 h-4" />
                    <span className="font-medium">開啟</span>
                  </button>

                  <button
                    onClick={() => handleStatusChange('IN_PROGRESS')}
                    className={`px-4 py-2 rounded-lg border transition-all duration-200 flex items-center space-x-2 ${
                      ticket.status === 'IN_PROGRESS'
                        ? 'bg-blue-500/20 border-blue-500/50 text-blue-300'
                        : 'bg-gray-700/30 border-gray-600/30 text-gray-400 hover:bg-blue-500/10 hover:border-blue-500/30'
                    }`}
                  >
                    <Clock className="w-4 h-4" />
                    <span className="font-medium">處理中</span>
                  </button>

                  <button
                    onClick={() => handleStatusChange('CLOSE')}
                    className={`px-4 py-2 rounded-lg border transition-all duration-200 flex items-center space-x-2 ${
                      ticket.status === 'CLOSE'
                        ? 'bg-green-500/20 border-green-500/50 text-green-300'
                        : 'bg-gray-700/30 border-gray-600/30 text-gray-400 hover:bg-green-500/10 hover:border-green-500/30'
                    }`}
                  >
                    <CheckCircle2 className="w-4 h-4" />
                    <span className="font-medium">已關閉</span>
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Comments Section */}
          <div className="flex-1 overflow-y-auto px-6 py-4 space-y-4">
            <h4 className="text-lg font-semibold text-white flex items-center space-x-2 sticky top-0 bg-gray-900/80 backdrop-blur-sm py-2 z-10">
              <MessageSquare className="w-5 h-5 text-blue-400" />
              <span>處理記錄</span>
              <span className="text-sm text-gray-400">({comments.length})</span>
            </h4>

            {isLoadingComments ? (
              <div className="flex items-center justify-center py-12">
                <Loader2 className="w-8 h-8 text-blue-400 animate-spin" />
              </div>
            ) : comments.length === 0 ? (
              <div className="text-center py-12">
                <MessageSquare className="w-12 h-12 text-gray-600 mx-auto mb-3" />
                <p className="text-gray-400">尚無處理紀錄</p>
              </div>
            ) : (
              <div className="space-y-3">
                {comments.map((comment) => (
                  <div
                    key={comment.id}
                    className="bg-gradient-to-br from-gray-800/60 to-gray-700/40 rounded-lg p-4 border border-gray-700/50"
                  >
                    <div className="flex items-start justify-between mb-2">
                      <div className="flex items-center space-x-2">
                        <div className="p-1.5 bg-blue-500/20 rounded-lg">
                          <User className="w-4 h-4 text-blue-400" />
                        </div>
                        <span className="text-sm font-medium text-gray-300">{comment.userId}</span>
                      </div>
                      <span className="text-xs text-gray-500">
                        {new Date(comment.createdDate).toLocaleString('zh-TW')}
                      </span>
                    </div>
                    <p className="text-gray-200 ml-8">{comment.comment}</p>
                  </div>
                ))}
                <div ref={commentsEndRef} />
              </div>
            )}
          </div>

          {/* Add Comment Section */}
          <div className="px-6 py-4 border-t border-gray-700/50 bg-gradient-to-r from-gray-800/40 to-gray-700/40">
            {!canComment && (
              <div className="mb-3 flex items-center space-x-2 p-3 bg-yellow-500/10 border border-yellow-500/30 rounded-lg">
                <Lock className="w-4 h-4 text-yellow-400" />
                <p className="text-sm text-yellow-200">
                  {ticket.status === 'OPEN' && '工單尚未處理，請先將狀態改為「處理中」才能新增紀錄'}
                  {ticket.status === 'CLOSE' && '工單已關閉，無法新增紀錄'}
                </p>
              </div>
            )}
            <div className="flex space-x-3">
              <input
                type="text"
                value={newComment}
                onChange={(e) => setNewComment(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && !isSubmitting && canComment && handleSubmitComment()}
                placeholder={canComment ? "輸入處理紀錄..." : "此工單目前無法新增紀錄"}
                disabled={isSubmitting || !canComment}
                className="flex-1 px-4 py-3 bg-gray-800/60 border border-gray-600/50 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500/50 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
              />
              <button
                onClick={handleSubmitComment}
                disabled={!newComment.trim() || isSubmitting || !canComment}
                className="px-6 py-3 bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-500 hover:to-cyan-500 text-white rounded-lg transition-all duration-200 font-semibold shadow-lg disabled:opacity-50 disabled:cursor-not-allowed flex items-center space-x-2"
              >
                {isSubmitting ? (
                  <Loader2 className="w-5 h-5 animate-spin" />
                ) : (
                  <>
                    <Send className="w-5 h-5" />
                    <span>發送</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
