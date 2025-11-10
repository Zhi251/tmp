import { createApiInstance } from './api';

const playerResourcesInstance = createApiInstance("http://localhost:8080/website/playerresources");
const playersInstance = createApiInstance("http://localhost:8080/website/players");

export async function GetPlayerById(id: string) {
    try {
        const res = await playerResourcesInstance.get(`/info/?id=${id}`);
        return res.data;
    } catch (error) {
        console.error("GetPlayerById failed", error);
        throw error;
    }
}

export async function GetBanLogs(playerId: string) {
    try {
        const res = await playersInstance.get(`/banlog?id=${playerId}`);
        return res.data;
    } catch (error) {
        console.error("GetBanLogs failed", error);
        throw error;
    }
}

export async function BanPlayer(id: string, type: number, log: string) {
    try {
        const requestBody = {
            "id": id,
            "type": type,
            "log": log
        };

        const res = await playersInstance.post('/ban', requestBody);
        return res.data;
    } catch (error) {
        console.error("BanPlayer failed", error);
        throw error;
    }
}
