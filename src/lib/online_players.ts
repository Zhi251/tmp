import axios from 'axios';

const axiosInstance = axios.create({
    baseURL: "http://localhost:8080/website",
    headers: {
        'Content-Type': 'application/json',
    },
    timeout: 10000,
});

// Helper function to get cookie value by name
function getCookie(name: string): string | null {
    if (typeof document === 'undefined') return null;

    const value = `; ${document.cookie}`;
    const parts = value.split(`; ${name}=`);
    if (parts.length === 2) {
        return parts.pop()?.split(';').shift() || null;
    }
    return null;
}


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
        // Get token from cookie
        const token = getCookie('token');

        // Add Authorization header if token exists
        const config = token ? {
            headers: {
                'Authorization': `Bearer ${token}`
            }
        } : {};
        const res = await axiosInstance.get('/onlineplayers/', config);
        return res.data;
    } catch (error) {
        console.error("Get online players failed", error);
        throw error;
    }
}

// 強制單個玩家離線
export async function forcePlayerOffline(playerId: string): Promise<ApiResponse> {
    try {
        // Get token from cookie
        const token = getCookie('token');

        // Add Authorization header if token exists
        const config = token ? {
            headers: {
                'Authorization': `Bearer ${token}`
            }
        } : {};
        const res = await axiosInstance.delete(`/onlineplayers/${playerId}`, config);
        return res.data;
    } catch (error) {
        console.error("Force player offline failed", error);
        throw error;
    }
}

// 強制所有玩家離線
export async function forceAllPlayersOffline(): Promise<ApiResponse> {
    try {
        // Get token from cookie
        const token = getCookie('token');

        // Add Authorization header if token exists
        const config = token ? {
            headers: {
                'Authorization': `Bearer ${token}`
            }
        } : {};
        const res = await axiosInstance.delete('/onlineplayers/', config);
        return res.data;
    } catch (error) {
        console.error("Force all players offline failed", error);
        throw error;
    }
}
