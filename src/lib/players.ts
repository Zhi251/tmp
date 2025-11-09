import axios from 'axios';

const axiosInstance = axios.create({
    baseURL: "http://localhost:8080/website/players",
    headers: {
        'Content-Type': 'application/json',
    },
    timeout: 60000, // 增加到35秒，給後端足夠的處理時間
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

export async function GetPlayers() {
    try {
        // Get token from cookie
        const token = getCookie('token');

        // Add Authorization header if token exists
        const config = token ? {
            headers: {
                'Authorization': `Bearer ${token}`
            }
        } : {};

        const res = await axiosInstance.get('/', config);
        return res.data;
    } catch (error) {
        console.error("GetPlayers failed", error);
        throw error;
    }
}
export async function BAN(id: string, type: number, log: string) {
    try {
        // Get token from cookie
        const token = getCookie('token');

        // Prepare request body
        const requestBody = {
            "id": id,
            "type": type,
            "log": log
        };

        // Add Authorization header if token exists
        if (token) {
            const res = await axiosInstance.post('/ban', requestBody, {
                headers: {
                    'Authorization': `Bearer ${token}`
                }
            });
            return res.data;
        } else {
            const res = await axiosInstance.post('/ban', requestBody);
            return res.data;
        }
    } catch (error) {
        console.error("BAN failed", error);
        throw error;
    }
}