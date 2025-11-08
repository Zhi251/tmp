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