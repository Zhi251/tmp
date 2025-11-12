import { createApiInstance } from './api';

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'https://api.zhienw.com';
const axiosInstance = createApiInstance(`${API_BASE_URL}/website/players`);

export async function GetPlayers() {
    try {
        const res = await axiosInstance.get('/');
        return res.data;
    } catch (error) {
        console.error("GetPlayers failed", error);
        throw error;
    }
}

export async function BAN(id: string, type: number, log: string) {
    try {
        const requestBody = {
            "id": id,
            "type": type,
            "log": log
        };

        const res = await axiosInstance.post('/ban', requestBody);
        return res.data;
    } catch (error) {
        console.error("BAN failed", error);
        throw error;
    }
}