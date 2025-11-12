'use client'

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Ban, CheckCircle, Shield, ShieldAlert, Users, Search, Info } from 'lucide-react';
import BanDialog from './components/banned_alert';
import SuccessDialog from './components/SuccessDialog';
import { GetPlayers, BAN } from '@/lib/players';
import { expToLevel } from '@/lib/levelUtils';

interface Player {
  id: string;
  name: string;
  level: number;
  status: 'normal' | 'banned';
}

export default function Page(){
    const router = useRouter();
    const [players, setPlayers] = useState<Player[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [searchId, setSearchId] = useState('');
    const [dialogOpen, setDialogOpen] = useState(false);
    const [successDialogOpen, setSuccessDialogOpen] = useState(false);
    const [successMessage, setSuccessMessage] = useState('');
    const [selectedPlayer, setSelectedPlayer] = useState<Player | null>(null);
    const [actionType, setActionType] = useState<'ban' | 'unban'>('ban');

    // Fetch players data on component mount
    useEffect(() => {
        const fetchPlayers = async () => {
            try {
                setLoading(true);
                const response = await GetPlayers();

                if (response.statusCode === 1 && response.data) {
                    // Map API response to Player interface
                    const mappedPlayers: Player[] = response.data.data.map((player: {id: string; username: string; exp: number; status: number}) => ({
                        id: player.id,
                        name: player.username,
                        level: player.exp,
                        status: player.status === 1 ? 'normal' : 'banned'
                    }));
                    setPlayers(mappedPlayers);
                    setError(null);
                } else {
                    setError('獲取玩家資料失敗');
                }
            } catch (err) {
                console.error('Error fetching players:', err);
                setError('無法連接到伺服器');
            } finally {
                setLoading(false);
            }
        };

        fetchPlayers();
    }, []);

    const handleBanClick = (player: Player) => {
        setSelectedPlayer(player);
        setActionType('ban');
        setDialogOpen(true);
    };

    const handleUnbanClick = (player: Player) => {
        setSelectedPlayer(player);
        setActionType('unban');
        setDialogOpen(true);
    };

    const handleConfirmAction = async (reason: string) => {
        if (!selectedPlayer) return;

        try {
            // Call BAN API
            // type: 0 = ban, 1 = unban
            const type = actionType === 'ban' ? 0 : 1;
            const response = await BAN(selectedPlayer.id, type, reason);

            if (response.statusCode === 1) {
                // Update local state if API call succeeds
                setPlayers(players.map(player =>
                    player.id === selectedPlayer.id
                        ? { ...player, status: player.status === 'normal' ? 'banned' : 'normal' }
                        : player
                ));

                // Show success dialog
                setSuccessMessage(
                    actionType === 'ban'
                        ? `已成功封禁玩家 ${selectedPlayer.name}`
                        : `已成功解除 ${selectedPlayer.name} 的封禁`
                );
                setSuccessDialogOpen(true);
            } else {
                // Show error if status code is not 1
                alert(`${actionType === 'ban' ? '封禁' : '解除封禁'}失敗，請重試`);
            }
        } catch (error) {
            console.error('Ban/Unban error:', error);
            alert(`操作失敗：無法連接到伺服器`);
        }
    };

    const handleViewDetails = (playerId: string) => {
        router.push(`/dashboard/players/${playerId}`);
    };

    // 根據搜尋條件過濾玩家
    const filteredPlayers = players.filter(player =>
        player.id.toLowerCase().includes(searchId.toLowerCase()) ||
        player.name.toLowerCase().includes(searchId.toLowerCase())
    );

    // Loading state
    if (loading) {
        return (
            <div className="p-6 space-y-6">
                <div className="flex items-center justify-center h-96">
                    <div className="text-center">
                        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500 mx-auto mb-4"></div>
                        <p className="text-gray-400">載入中...</p>
                    </div>
                </div>
            </div>
        );
    }

    // Error state
    if (error) {
        return (
            <div className="p-6 space-y-6">
                <div className="flex items-center justify-center h-96">
                    <div className="text-center">
                        <div className="text-red-500 text-lg font-semibold mb-2">{error}</div>
                        <button
                            onClick={() => window.location.reload()}
                            className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors"
                        >
                            重新載入
                        </button>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="p-6 space-y-6">
            {/* Header Section */}
            <div className="mb-8">
                <div className="flex items-center gap-3 mb-3">
                    <div className="p-3 bg-blue-600 rounded-lg">
                        <Users className="w-6 h-6 text-white" />
                    </div>
                    <div>
                        <h1 className="text-3xl font-bold text-white">玩家管理</h1>
                        <p className="text-gray-400 mt-1">管理所有玩家的狀態和權限</p>
                    </div>
                </div>
            </div>

            {/* Stats Bar */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                <div className="bg-gradient-to-br from-blue-600 to-blue-700 rounded-xl p-4 shadow-lg border border-blue-500/30">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-blue-100 text-sm font-medium">總玩家數</p>
                            <p className="text-white text-2xl font-bold mt-1">{players.length}</p>
                        </div>
                        <Users className="w-10 h-10 text-blue-200 opacity-50" />
                    </div>
                </div>
                <div className="bg-gradient-to-br from-green-600 to-green-700 rounded-xl p-4 shadow-lg border border-green-500/30">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-green-100 text-sm font-medium">正常玩家</p>
                            <p className="text-white text-2xl font-bold mt-1">
                                {players.filter(p => p.status === 'normal').length}
                            </p>
                        </div>
                        <CheckCircle className="w-10 h-10 text-green-200 opacity-50" />
                    </div>
                </div>
                <div className="bg-gradient-to-br from-red-600 to-red-700 rounded-xl p-4 shadow-lg border border-red-500/30">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-red-100 text-sm font-medium">封禁玩家</p>
                            <p className="text-white text-2xl font-bold mt-1">
                                {players.filter(p => p.status === 'banned').length}
                            </p>
                        </div>
                        <ShieldAlert className="w-10 h-10 text-red-200 opacity-50" />
                    </div>
                </div>
            </div>

            {/* Search Bar */}
            <div className="bg-gray-900 rounded-xl shadow-lg border border-gray-800 p-4">
                <div className="flex items-center gap-3">
                    <div className="flex-1 relative">
                        <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                            <Search className="w-5 h-5 text-gray-400" />
                        </div>
                        <input
                            type="text"
                            placeholder="輸入玩家 ID 或名稱搜尋..."
                            value={searchId}
                            onChange={(e) => setSearchId(e.target.value)}
                            className="w-full pl-12 pr-4 py-3 bg-gray-800 border border-gray-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                        />
                    </div>
                    {searchId && (
                        <button
                            onClick={() => setSearchId('')}
                            className="px-4 py-3 bg-gray-800 hover:bg-gray-700 text-gray-300 rounded-lg border border-gray-700 transition-colors"
                        >
                            清除
                        </button>
                    )}
                </div>
                {searchId && (
                    <div className="mt-3 text-sm text-gray-400">
                        找到 {filteredPlayers.length} 個結果
                    </div>
                )}
            </div>

            {/* Table Section */}
            <div className="bg-gray-900 rounded-xl shadow-2xl border border-gray-800 overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full">
                        <thead>
                            <tr className="bg-gradient-to-r from-gray-800 to-gray-850 border-b border-gray-700">
                                <th className="px-6 py-4 text-left text-xs font-bold text-gray-200 uppercase tracking-wider">
                                    <div className="flex items-center gap-2">
                                        <span className="w-1 h-4 bg-blue-500 rounded"></span>
                                        玩家ID
                                    </div>
                                </th>
                                <th className="px-6 py-4 text-left text-xs font-bold text-gray-200 uppercase tracking-wider">
                                    名稱
                                </th>
                                <th className="px-6 py-4 text-left text-xs font-bold text-gray-200 uppercase tracking-wider">
                                    等級
                                </th>
                                <th className="px-6 py-4 text-left text-xs font-bold text-gray-200 uppercase tracking-wider">
                                    狀態
                                </th>
                                <th className="px-6 py-4 text-center text-xs font-bold text-gray-200 uppercase tracking-wider">
                                    詳細資訊
                                </th>
                                <th className="px-6 py-4 text-center text-xs font-bold text-gray-200 uppercase tracking-wider">
                                    操作
                                </th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-800/50">
                            {filteredPlayers.length > 0 ? (
                                filteredPlayers.map((player, index) => (
                                    <tr
                                        key={player.id}
                                        className={`
                                            ${index % 2 === 0 ? 'bg-gray-900/50' : 'bg-gray-900'}
                                            hover:bg-gray-800/70 transition-all duration-200 group
                                        `}
                                    >
                                        <td className="px-6 py-5 whitespace-nowrap">
                                            <div className="flex items-center gap-3">
                                                <div className="w-2 h-2 bg-blue-500 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"></div>
                                                <span className="text-sm font-mono text-gray-300 font-semibold bg-gray-800 px-3 py-1 rounded-md border border-gray-700">
                                                    {player.id}
                                                </span>
                                            </div>
                                        </td>
                                        <td className="px-6 py-5 whitespace-nowrap">
                                            <span className="text-sm font-semibold text-white">{player.name}</span>
                                        </td>
                                        <td className="px-6 py-5 whitespace-nowrap">
                                            <div className="flex items-center gap-2">
                                                <span className="text-sm font-bold text-gray-200">Lv.</span>
                                                <span className="text-sm font-semibold text-gray-200">{expToLevel(player.level)}</span>
                                            </div>
                                        </td>
                                        <td className="px-6 py-5 whitespace-nowrap">
                                            {player.status === 'normal' ? (
                                                <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-semibold bg-gradient-to-r from-green-500/20 to-emerald-500/20 text-green-400 border border-green-500/40 shadow-lg shadow-green-500/10">
                                                    <CheckCircle className="w-4 h-4" />
                                                    正常
                                                </span>
                                            ) : (
                                                <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-semibold bg-gradient-to-r from-red-500/20 to-rose-500/20 text-red-400 border border-red-500/40 shadow-lg shadow-red-500/10">
                                                    <ShieldAlert className="w-4 h-4" />
                                                    封禁
                                                </span>
                                            )}
                                        </td>
                                        <td className="px-6 py-5 whitespace-nowrap text-center">
                                            <button
                                                onClick={() => handleViewDetails(player.id)}
                                                className="inline-flex items-center gap-2 px-4 py-2 bg-gray-800 hover:bg-gray-700 text-gray-300 rounded-lg border border-gray-700 transition-colors"
                                            >
                                                <Info className="w-4 h-4" />
                                                查看
                                            </button>
                                        </td>
                                        <td className="px-6 py-5 whitespace-nowrap text-center">
                                            {player.status === 'normal' ? (
                                                <button
                                                    onClick={() => handleBanClick(player)}
                                                    className="inline-flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800 text-white text-sm font-semibold rounded-lg transition-all duration-200 shadow-lg hover:shadow-xl hover:shadow-red-500/30 w-36 justify-center transform hover:scale-105"
                                                >
                                                    <Ban className="w-4 h-4" />
                                                    封禁
                                                </button>
                                            ) : (
                                                <button
                                                    onClick={() => handleUnbanClick(player)}
                                                    className="inline-flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-green-600 to-green-700 hover:from-green-700 hover:to-green-800 text-white text-sm font-semibold rounded-lg transition-all duration-200 shadow-lg hover:shadow-xl hover:shadow-green-500/30 w-36 justify-center transform hover:scale-105"
                                                >
                                                    <Shield className="w-4 h-4" />
                                                    解除封禁
                                                </button>
                                            )}
                                        </td>
                                    </tr>
                                ))
                            ) : (
                                <tr>
                                    <td colSpan={6} className="px-6 py-12 text-center">
                                        <div className="flex flex-col items-center gap-3">
                                            <Search className="w-12 h-12 text-gray-600" />
                                            <p className="text-gray-400 text-lg font-medium">找不到符合的玩家</p>
                                            <p className="text-gray-500 text-sm">請嘗試其他搜尋條件</p>
                                        </div>
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* Ban/Unban Dialog */}
            <BanDialog
                isOpen={dialogOpen}
                onClose={() => setDialogOpen(false)}
                onConfirm={handleConfirmAction}
                playerName={selectedPlayer?.name || ''}
                actionType={actionType}
            />

            {/* Success Dialog */}
            <SuccessDialog
                isOpen={successDialogOpen}
                onClose={() => setSuccessDialogOpen(false)}
                message={successMessage}
                type={actionType}
            />
        </div>
    )
}