'use client'

import { useState, useEffect } from 'react';
import PageHeader from './components/PageHeader';
import SearchBar from './components/SearchBar';
import AnnouncementsTable from './components/AnnouncementsTable';
import CreateAnnouncementDialog from './components/CreateAnnouncementDialog';
import ViewAnnouncementDialog from './components/ViewAnnouncementDialog';
import ConfirmDialog from './components/ConfirmDialog';
import { GetAnnouncements, GetAnnouncementById, CreateAnnouncement, UpdateAnnouncement, DeleteAnnouncement as DeleteAnnouncementAPI } from '@/lib/announcements';

interface Announcement {
  id: string;
  title: string;
  content: string;
  createdDate: string;
  modifiedDate: string;
  publisherId: string;
}

interface AnnouncementResponse {
  id: string;
  title: string;
  content?: string;
  authorId: string;
  createdDate: string;
  modifiedDate: string;
}

export default function Page() {
  const [announcements, setAnnouncements] = useState<Announcement[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [createDialogOpen, setCreateDialogOpen] = useState(false);
  const [viewDialogOpen, setViewDialogOpen] = useState(false);
  const [selectedAnnouncement, setSelectedAnnouncement] = useState<Announcement | null>(null);
  const [confirmDialog, setConfirmDialog] = useState<{
    isOpen: boolean;
    title: string;
    message: string;
    onConfirm: () => void;
    type?: 'warning' | 'danger' | 'success';
  }>({
    isOpen: false,
    title: '',
    message: '',
    onConfirm: () => {}
  });

  // Fetch announcements on component mount
  useEffect(() => {
    fetchAnnouncements();
  }, []);

  const fetchAnnouncements = async () => {
    try {
      setLoading(true);
      const response = await GetAnnouncements();

      if (response.statusCode === 1 && response.data) {
        const formattedAnnouncements = response.data.announcement.map((ann: AnnouncementResponse) => ({
          id: ann.id,
          title: ann.title,
          content: ann.content || '', // Content might not be in list view
          createdDate: new Date(ann.createdDate).toLocaleString('zh-TW'),
          modifiedDate: new Date(ann.modifiedDate).toLocaleString('zh-TW'),
          publisherId: ann.authorId
        }));
        setAnnouncements(formattedAnnouncements);
      }
    } catch (error) {
      console.error('Failed to fetch announcements:', error);
      setConfirmDialog({
        isOpen: true,
        title: '錯誤',
        message: '無法載入公告列表，請稍後再試。',
        type: 'danger',
        onConfirm: () => {
          setConfirmDialog(prev => ({ ...prev, isOpen: false }));
        }
      });
    } finally {
      setLoading(false);
    }
  };

  const filteredAnnouncements = announcements.filter(announcement =>
    announcement.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
    announcement.title.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleCreateAnnouncement = async (title: string, content: string) => {
    try {
      const response = await CreateAnnouncement(title, content);

      if (response.statusCode === 1 && response.data) {
        const newAnnouncement: Announcement = {
          id: response.data.id,
          title: response.data.title,
          content: response.data.content,
          createdDate: new Date(response.data.createdDate).toLocaleString('zh-TW'),
          modifiedDate: new Date(response.data.modifiedDate).toLocaleString('zh-TW'),
          publisherId: response.data.authorId
        };

        setAnnouncements([newAnnouncement, ...announcements]);
        setCreateDialogOpen(false);

        setConfirmDialog({
          isOpen: true,
          title: '新增成功',
          message: `公告「${title}」已成功新增。`,
          type: 'success',
          onConfirm: () => {
            setConfirmDialog(prev => ({ ...prev, isOpen: false }));
          }
        });
      }
    } catch (error) {
      console.error('Failed to create announcement:', error);
      setConfirmDialog({
        isOpen: true,
        title: '新增失敗',
        message: '無法新增公告，請稍後再試。',
        type: 'danger',
        onConfirm: () => {
          setConfirmDialog(prev => ({ ...prev, isOpen: false }));
        }
      });
    }
  };

  const handleViewAnnouncement = async (announcement: Announcement) => {
    try {
      // Fetch full announcement details including content
      const response = await GetAnnouncementById(announcement.id);

      if (response.statusCode === 1 && response.data) {
        const fullAnnouncement: Announcement = {
          id: response.data.id,
          title: response.data.title,
          content: response.data.content,
          createdDate: new Date(response.data.createdDate).toLocaleString('zh-TW'),
          modifiedDate: new Date(response.data.modifiedDate).toLocaleString('zh-TW'),
          publisherId: response.data.authorId
        };
        setSelectedAnnouncement(fullAnnouncement);
        setViewDialogOpen(true);
      }
    } catch (error) {
      console.error('Failed to fetch announcement details:', error);
      setConfirmDialog({
        isOpen: true,
        title: '錯誤',
        message: '無法載入公告詳情，請稍後再試。',
        type: 'danger',
        onConfirm: () => {
          setConfirmDialog(prev => ({ ...prev, isOpen: false }));
        }
      });
    }
  };

  const handleUpdateAnnouncement = async (id: string, title: string, content: string) => {
    try {
      const response = await UpdateAnnouncement(id, title, content);

      if (response.statusCode === 1 && response.data) {
        // Update the announcement in the list
        const updatedAnnouncement: Announcement = {
          id: response.data.id,
          title: response.data.title,
          content: response.data.content,
          createdDate: new Date(response.data.createdDate).toLocaleString('zh-TW'),
          modifiedDate: new Date(response.data.modifiedDate).toLocaleString('zh-TW'),
          publisherId: response.data.authorId
        };

        setAnnouncements(announcements.map(a =>
          a.id === id ? updatedAnnouncement : a
        ));
        setSelectedAnnouncement(updatedAnnouncement);

        setConfirmDialog({
          isOpen: true,
          title: '更新成功',
          message: '公告已成功更新。',
          type: 'success',
          onConfirm: () => {
            setConfirmDialog(prev => ({ ...prev, isOpen: false }));
          }
        });
      }
    } catch (error) {
      console.error('Failed to update announcement:', error);
      setConfirmDialog({
        isOpen: true,
        title: '更新失敗',
        message: '無法更新公告，請稍後再試。',
        type: 'danger',
        onConfirm: () => {
          setConfirmDialog(prev => ({ ...prev, isOpen: false }));
        }
      });
    }
  };

  const handleDeleteAnnouncement = (id: string) => {
    const announcement = announcements.find(a => a.id === id);

    setConfirmDialog({
      isOpen: true,
      title: '確認刪除',
      message: `確定要刪除公告「${announcement?.title}」嗎？此操作無法復原。`,
      type: 'danger',
      onConfirm: async () => {
        try {
          await DeleteAnnouncementAPI(id);
          setAnnouncements(announcements.filter(a => a.id !== id));
          setConfirmDialog(prev => ({ ...prev, isOpen: false }));

          // Show success message
          setTimeout(() => {
            setConfirmDialog({
              isOpen: true,
              title: '刪除成功',
              message: '公告已成功刪除。',
              type: 'success',
              onConfirm: () => {
                setConfirmDialog(prev => ({ ...prev, isOpen: false }));
              }
            });
          }, 300);
        } catch (error) {
          console.error('Failed to delete announcement:', error);
          setConfirmDialog({
            isOpen: true,
            title: '刪除失敗',
            message: '無法刪除公告，請稍後再試。',
            type: 'danger',
            onConfirm: () => {
              setConfirmDialog(prev => ({ ...prev, isOpen: false }));
            }
          });
        }
      }
    });
  };

  return (
    <div className="p-8">
      <PageHeader onCreateClick={() => setCreateDialogOpen(true)} />
      <SearchBar searchQuery={searchQuery} onSearchChange={setSearchQuery} />
      {loading ? (
        <div className="flex justify-center items-center h-64">
          <div className="text-gray-500">載入中...</div>
        </div>
      ) : (
        <AnnouncementsTable
          announcements={filteredAnnouncements}
          onView={handleViewAnnouncement}
          onDelete={handleDeleteAnnouncement}
        />
      )}

      <CreateAnnouncementDialog
        isOpen={createDialogOpen}
        onClose={() => setCreateDialogOpen(false)}
        onCreate={handleCreateAnnouncement}
      />

      <ViewAnnouncementDialog
        isOpen={viewDialogOpen}
        announcement={selectedAnnouncement}
        onClose={() => setViewDialogOpen(false)}
        onUpdate={handleUpdateAnnouncement}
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
  );
}