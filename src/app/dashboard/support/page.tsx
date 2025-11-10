'use client'

import { useState, useEffect } from 'react';
import PageHeader from './components/PageHeader';
import SearchBar from './components/SearchBar';
import TicketsTable from './components/TicketsTable';
import ViewTicketDialog from './components/ViewTicketDialog';
import ConfirmDialog from './components/ConfirmDialog';
import { GetAllTickets, GetTicketComments, AddTicketComment, UpdateTicketStatus, DeleteTicket } from '@/lib/support';
import { Loader2 } from 'lucide-react';

interface TicketData {
  id: string;
  userId: string;
  title: string;
  description: string;
  status: 'OPEN' | 'IN_PROGRESS' | 'CLOSE';
  createdDate: string;
  modifiedDate: string;
}

interface Comment {
  id: string;
  ticketId: string;
  userId: string;
  comment: string;
  createdDate: string;
}

export default function Page() {
  const [tickets, setTickets] = useState<TicketData[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('ALL');
  const [viewDialogOpen, setViewDialogOpen] = useState(false);
  const [selectedTicket, setSelectedTicket] = useState<TicketData | null>(null);
  const [comments, setComments] = useState<Comment[]>([]);
  const [isLoadingComments, setIsLoadingComments] = useState(false);
  const [confirmDialog, setConfirmDialog] = useState<{
    isOpen: boolean;
    title: string;
    message: string;
    onConfirm: () => void;
    type?: 'warning' | 'danger' | 'success' | 'info';
  }>({
    isOpen: false,
    title: '',
    message: '',
    onConfirm: () => {}
  });

  useEffect(() => {
    fetchTickets();
  }, []);

  const fetchTickets = async () => {
    try {
      setLoading(true);
      const response = await GetAllTickets();

      if (response.statusCode === 1 && response.data) {
        const formattedTickets = response.data.tickets.map((ticket: any) => ({
          id: ticket.id,
          userId: ticket.userId,
          title: ticket.title,
          description: ticket.description,
          status: ticket.status,
          createdDate: new Date(ticket.createdDate).toLocaleString('zh-TW'),
          modifiedDate: new Date(ticket.modifiedDate).toLocaleString('zh-TW')
        }));
        setTickets(formattedTickets);
      }
    } catch (error) {
      console.error('Failed to fetch tickets:', error);
      setConfirmDialog({
        isOpen: true,
        title: '錯誤',
        message: '無法載入工單列表，請稍後再試。',
        type: 'danger',
        onConfirm: () => {
          setConfirmDialog(prev => ({ ...prev, isOpen: false }));
        }
      });
    } finally {
      setLoading(false);
    }
  };

  const fetchComments = async (ticketId: string) => {
    try {
      setIsLoadingComments(true);
      const response = await GetTicketComments(ticketId);

      if (response.statusCode === 1 && response.data) {
        setComments(response.data.comments);
      }
    } catch (error) {
      console.error('Failed to fetch comments:', error);
      setComments([]);
    } finally {
      setIsLoadingComments(false);
    }
  };

  const handleViewTicket = async (ticket: TicketData) => {
    setSelectedTicket(ticket);
    setViewDialogOpen(true);
    await fetchComments(ticket.id);
  };

  const handleAddComment = async (ticketId: string, comment: string) => {
    try {
      const response = await AddTicketComment(ticketId, comment);

      if (response.statusCode === 1 && response.data) {
        // Refresh comments
        await fetchComments(ticketId);
      }
    } catch (error) {
      console.error('Failed to add comment:', error);
      setConfirmDialog({
        isOpen: true,
        title: '錯誤',
        message: '無法新增留言，請稍後再試。',
        type: 'danger',
        onConfirm: () => {
          setConfirmDialog(prev => ({ ...prev, isOpen: false }));
        }
      });
    }
  };

  const handleStatusChange = async (ticketId: string, status: 'OPEN' | 'IN_PROGRESS' | 'CLOSE') => {
    try {
      const response = await UpdateTicketStatus(ticketId, status);

      if (response.statusCode === 1 && response.data) {
        // Update ticket in list
        setTickets(tickets.map(ticket =>
          ticket.id === ticketId
            ? {
                ...ticket,
                status: response.data.status,
                modifiedDate: new Date(response.data.modifiedDate).toLocaleString('zh-TW')
              }
            : ticket
        ));

        // Update selected ticket
        if (selectedTicket && selectedTicket.id === ticketId) {
          setSelectedTicket({
            ...selectedTicket,
            status: response.data.status,
            modifiedDate: new Date(response.data.modifiedDate).toLocaleString('zh-TW')
          });
        }

        setConfirmDialog({
          isOpen: true,
          title: '更新成功',
          message: `工單狀態已更新為「${getStatusText(status)}」。`,
          type: 'success',
          onConfirm: () => {
            setConfirmDialog(prev => ({ ...prev, isOpen: false }));
          }
        });
      }
    } catch (error) {
      console.error('Failed to update status:', error);
      setConfirmDialog({
        isOpen: true,
        title: '錯誤',
        message: '無法更新工單狀態，請稍後再試。',
        type: 'danger',
        onConfirm: () => {
          setConfirmDialog(prev => ({ ...prev, isOpen: false }));
        }
      });
    }
  };

  const handleDeleteTicket = (id: string) => {
    const ticket = tickets.find(t => t.id === id);
    setConfirmDialog({
      isOpen: true,
      title: '確認刪除',
      message: `確定要刪除工單「${ticket?.title}」嗎？此操作無法復原。`,
      type: 'danger',
      onConfirm: async () => {
        setConfirmDialog(prev => ({ ...prev, isOpen: false }));

        try {
          await DeleteTicket(id);
          setTickets(tickets.filter(t => t.id !== id));

          setConfirmDialog({
            isOpen: true,
            title: '刪除成功',
            message: '工單已成功刪除。',
            type: 'success',
            onConfirm: () => {
              setConfirmDialog(prev => ({ ...prev, isOpen: false }));
            }
          });
        } catch (error) {
          console.error('Failed to delete ticket:', error);
          setConfirmDialog({
            isOpen: true,
            title: '刪除失敗',
            message: '無法刪除工單，請稍後再試。',
            type: 'danger',
            onConfirm: () => {
              setConfirmDialog(prev => ({ ...prev, isOpen: false }));
            }
          });
        }
      }
    });
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'OPEN': return '開啟';
      case 'IN_PROGRESS': return '處理中';
      case 'CLOSE': return '已關閉';
      default: return status;
    }
  };

  const filteredTickets = tickets.filter(ticket => {
    const matchesSearch =
      ticket.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
      ticket.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      ticket.userId.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesStatus = statusFilter === 'ALL' || ticket.status === statusFilter;

    return matchesSearch && matchesStatus;
  });

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 flex items-center justify-center">
        <div className="text-center">
          <Loader2 className="w-12 h-12 text-blue-400 animate-spin mx-auto mb-4" />
          <p className="text-gray-300 text-lg">載入工單資料中...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen p-6">
      <div className="max-w-7xl mx-auto">
        <PageHeader />

        <SearchBar
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          statusFilter={statusFilter}
          onStatusFilterChange={setStatusFilter}
        />

        <div className="mb-4 flex items-center justify-between">
          <p className="text-gray-400">
            共 <span className="text-white font-semibold">{filteredTickets.length}</span> 個工單
            {statusFilter !== 'ALL' && (
              <span className="ml-2">
                (篩選: <span className="text-blue-400">{getStatusText(statusFilter)}</span>)
              </span>
            )}
          </p>
        </div>

        <TicketsTable
          tickets={filteredTickets}
          onView={handleViewTicket}
          onDelete={handleDeleteTicket}
        />

        <ViewTicketDialog
          isOpen={viewDialogOpen}
          onClose={() => {
            setViewDialogOpen(false);
            setSelectedTicket(null);
            setComments([]);
          }}
          ticket={selectedTicket}
          comments={comments}
          onStatusChange={handleStatusChange}
          onAddComment={handleAddComment}
          isLoadingComments={isLoadingComments}
        />

        <ConfirmDialog
          isOpen={confirmDialog.isOpen}
          title={confirmDialog.title}
          message={confirmDialog.message}
          onConfirm={confirmDialog.onConfirm}
          onCancel={() => setConfirmDialog(prev => ({ ...prev, isOpen: false }))}
          type={confirmDialog.type}
        />
      </div>
    </div>
  );
}