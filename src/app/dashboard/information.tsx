'use client';

import { useEffect, useState } from 'react';
import StatsCard from './components/StatsCard';

export default function InformationPage() {
  const [stats, setStats] = useState({
    onlinePlayers: 1247,
    newPlayers: 156,
    serverLoad: '67%'
  });

  // 模擬即時數據更新
  useEffect(() => {
    const interval = setInterval(() => {
      setStats(prev => ({
        ...prev,
        onlinePlayers: Math.floor(1200 + Math.random() * 100),
        newPlayers: Math.floor(150 + Math.random() * 20),
        serverLoad: `${Math.floor(60 + Math.random() * 20)}%`
      }));
    }, 5000); // 每5秒更新一次

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="mb-8">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl font-bold text-white">即時數據</h2>
        <div className="flex items-center space-x-2">
          <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
          <span className="text-sm text-gray-400">數據即時更新中</span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <StatsCard
          title="在線玩家"
          value={stats.onlinePlayers.toLocaleString()}
          icon={
            <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
            </svg>
          }
          iconColor="bg-blue-600"
        />

        <StatsCard
          title="本日新增玩家"
          value={stats.newPlayers}
          icon={
            <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18 9v3m0 0v3m0-3h3m-3 0h-3m-2-5a4 4 0 11-8 0 4 4 0 018 0zM3 20a6 6 0 0112 0v1H3v-1z" />
            </svg>
          }
          trend={{ value: 12.3, isPositive: true }}
          iconColor="bg-green-600"
        />

        <StatsCard
          title="伺服器負載"
          value={stats.serverLoad}
          icon={
            <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 12h14M5 12a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v4a2 2 0 01-2 2M5 12a2 2 0 00-2 2v4a2 2 0 002 2h14a2 2 0 002-2v-4a2 2 0 00-2-2m-2-4h.01M17 16h.01" />
            </svg>
          }
          status={parseInt(stats.serverLoad) > 80 ? 'warning' : 'normal'}
          iconColor="bg-orange-600"
        />
      </div>
    </div>
  );
}

