import axios from 'axios';

const playerResourcesInstance = axios.create({
    baseURL: "http://localhost:8080/website/playerresources",
    headers: {
        'Content-Type': 'application/json',
    },
    timeout: 60000,
})

const playersInstance = axios.create({
    baseURL: "http://localhost:8080/website/players",
    headers: {
        'Content-Type': 'application/json',
    },
    timeout: 60000,
})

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

export async function GetPlayerById(id: string) {
    try {
        const token = getCookie('token');
        const config = token ? {
            headers: {
                'Authorization': `Bearer ${token}`
            }
        } : {};

        const res = await playerResourcesInstance.get(`/info/?id=${id}`, config);
        return res.data;
    } catch (error) {
        console.error("GetPlayerById failed", error);
        throw error;
    }
}

export async function GetBanLogs(playerId: string) {
    try {
        const token = getCookie('token');
        const config = token ? {
            headers: {
                'Authorization': `Bearer ${token}`
            }
        } : {};

        const res = await playersInstance.get(`/banlog?id=${playerId}`, config);
        return res.data;
    } catch (error) {
        console.error("GetBanLogs failed", error);
        throw error;
    }
}

export async function BanPlayer(id: string, type: number, log: string) {
    try {
        const token = getCookie('token');
        const requestBody = {
            "id": id,
            "type": type,
            "log": log
        };

        if (token) {
            const res = await playersInstance.post('/ban', requestBody, {
                headers: {
                    'Authorization': `Bearer ${token}`
                }
            });
            return res.data;
        } else {
            const res = await playersInstance.post('/ban', requestBody);
            return res.data;
        }
    } catch (error) {
        console.error("BanPlayer failed", error);
        throw error;
    }
}
