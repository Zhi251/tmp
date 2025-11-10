import { apiInstance } from './api';

export interface OnlinePlayer {
    id: string;
    username: string;
    exp: number;
}

export interface OnlinePlayersResponse {
    statusCode: number;
    data: {
        count: number;
        data: OnlinePlayer[];
    };
}

export interface ApiResponse {
    statusCode: number;
    data: null;
}

// 獲取在線玩家列表
export async function getOnlinePlayers(): Promise<OnlinePlayersResponse> {
    try {
        const res = await apiInstance.get('/onlineplayers/');
        return res.data;
    } catch (error) {
        console.error("Get online players failed", error);
        throw error;
    }
}

// 強制單個玩家離線
export async function forcePlayerOffline(playerId: string): Promise<ApiResponse> {
    try {
        const res = await apiInstance.delete(`/onlineplayers/${playerId}`);
        return res.data;
    } catch (error) {
        console.error("Force player offline failed", error);
        throw error;
    }
}

// 強制所有玩家離線
export async function forceAllPlayersOffline(): Promise<ApiResponse> {
    try {
        const res = await apiInstance.delete('/onlineplayers/');
        return res.data;
    } catch (error) {
        console.error("Force all players offline failed", error);
        throw error;
    }
}
