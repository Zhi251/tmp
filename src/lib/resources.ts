import { createApiInstance } from './api';

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'https://api.zhienw.com';
const axiosInstance = createApiInstance(`${API_BASE_URL}/website/playerresources`);
const shopAxiosInstance = createApiInstance(`${API_BASE_URL}/website/props`);

// Get player basic info
export async function GetPlayerInfo(id: string) {
    try {
        const res = await axiosInstance.get(`/info/?id=${id}`);
        return res.data;
    } catch (error) {
        console.error("GetPlayerInfo failed", error);
        throw error;
    }
}

// Get player currency (diamonds and gold)
export async function GetPlayerCurrency(id: string) {
    try {
        const res = await axiosInstance.get(`/currency/?id=${id}`);
        return res.data;
    } catch (error) {
        console.error("GetPlayerCurrency failed", error);
        throw error;
    }
}

// Get player resources (props/items)
export async function GetPlayerResources(id: string) {
    try {
        const res = await axiosInstance.get(`/resources/?id=${id}`);
        return res.data;
    } catch (error) {
        console.error("GetPlayerResources failed", error);
        throw error;
    }
}

// Update player currency (diamonds and/or gold)
export async function UpdatePlayerCurrency(id: string, diamond?: number, gold?: number) {
    try {
        const payload: { id: string; diamond?: number; gold?: number } = { id };
        if (diamond !== undefined) payload.diamond = diamond;
        if (gold !== undefined) payload.gold = gold;

        const res = await axiosInstance.put(`/currency/`, payload);
        return res.data;
    } catch (error) {
        console.error("UpdatePlayerCurrency failed", error);
        throw error;
    }
}

// Update player resource/item quantity
export async function UpdatePlayerResource(id: string, propsId: string, num: number) {
    try {
        const payload = {
            id,
            propsId,
            num
        };

        const res = await axiosInstance.put(`/resources/`, payload);
        return res.data;
    } catch (error) {
        console.error("UpdatePlayerResource failed", error);
        throw error;
    }
}

// Add new item to player
export async function AddPlayerResource(id: string, propsName: string, num: number) {
    try {
        const payload = {
            id,
            props: {
                name: propsName,
                num
            }
        };

        const res = await axiosInstance.post(`/resources/`, payload);
        return res.data;
    } catch (error) {
        console.error("AddPlayerResource failed", error);
        throw error;
    }
}

// Delete player resource/item
export async function DeletePlayerResource(playerId: string, propsId: string) {
    try {
        const res = await axiosInstance.delete(`/resources/${playerId}?propsId=${propsId}`);
        return res.data;
    } catch (error) {
        console.error("DeletePlayerResource failed", error);
        throw error;
    }
}

// Get all props from shop
export async function GetAllProps() {
    try {
        const res = await shopAxiosInstance.get(`/shop`);
        return res.data;
    } catch (error) {
        console.error("GetAllProps failed", error);
        throw error;
    }
}
