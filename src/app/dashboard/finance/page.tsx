'use client'

import { useState, useEffect } from 'react';
import PageHeader from './components/PageHeader';
import SearchBar from './components/SearchBar';
import LogsTable from './components/LogsTable';
import { getLogs } from '@/lib/logs';

interface LogEntry {
  id: string;
  username: string;
  role: string;
  method: string;
  path: string;
  action: string;
  params: string;
  ipAddress: string;
  status: string;
  errorMessage: string | null;
  createdDate: string;
}

export default function Page() {
  const [logs, setLogs] = useState<LogEntry[]>([]);
  const [filteredLogs, setFilteredLogs] = useState<LogEntry[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [filterStatus, setFilterStatus] = useState('ALL');

  // Fetch logs on component mount
  useEffect(() => {
    fetchLogs();
  }, []);

  // Filter logs when search query or status filter changes
  useEffect(() => {
    filterLogs();
  }, [searchQuery, filterStatus, logs]);

  const fetchLogs = async () => {
    try {
      setLoading(true);
      const data = await getLogs();
      setLogs(data);
    } catch (error) {
      console.error('獲取日誌失敗:', error);
    } finally {
      setLoading(false);
    }
  };

  const filterLogs = () => {
    let filtered = logs;

    // Filter by status
    if (filterStatus !== 'ALL') {
      filtered = filtered.filter(log => log.status === filterStatus);
    }

    // Filter by search query
    if (searchQuery.trim() !== '') {
      const query = searchQuery.toLowerCase();
      filtered = filtered.filter(log =>
        log.username.toLowerCase().includes(query) ||
        log.path.toLowerCase().includes(query) ||
        log.action.toLowerCase().includes(query) ||
        log.ipAddress.toLowerCase().includes(query) ||
        log.method.toLowerCase().includes(query)
      );
    }

    setFilteredLogs(filtered);
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="flex flex-col items-center space-y-4">
          <div className="w-16 h-16 border-4 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
          <p className="text-gray-400 text-lg">載入日誌中...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen p-8">
      <PageHeader />
      <SearchBar
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        filterStatus={filterStatus}
        onFilterChange={setFilterStatus}
      />
      <LogsTable logs={filteredLogs} />
    </div>
  );
}