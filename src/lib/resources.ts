import axios from 'axios';

const axiosInstance = axios.create({
    baseURL: "http://localhost:8080/website/playerresources",
    headers: {
        'Content-Type': 'application/json',
    },
    timeout: 60000,
})

const shopAxiosInstance = axios.create({
    baseURL: "http://localhost:8080/website/props",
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

// Get player basic info
export async function GetPlayerInfo(id: string) {
    try {
        const token = getCookie('token');
        const config = token ? {
            headers: {
                'Authorization': `Bearer ${token}`
            }
        } : {};

        const res = await axiosInstance.get(`/info/?id=${id}`, config);
        return res.data;
    } catch (error) {
        console.error("GetPlayerInfo failed", error);
        throw error;
    }
}

// Get player currency (diamonds and gold)
export async function GetPlayerCurrency(id: string) {
    try {
        const token = getCookie('token');
        const config = token ? {
            headers: {
                'Authorization': `Bearer ${token}`
            }
        } : {};

        const res = await axiosInstance.get(`/currency/?id=${id}`, config);
        return res.data;
    } catch (error) {
        console.error("GetPlayerCurrency failed", error);
        throw error;
    }
}

// Get player resources (props/items)
export async function GetPlayerResources(id: string) {
    try {
        const token = getCookie('token');
        const config = token ? {
            headers: {
                'Authorization': `Bearer ${token}`
            }
        } : {};

        const res = await axiosInstance.get(`/resources/?id=${id}`, config);
        return res.data;
    } catch (error) {
        console.error("GetPlayerResources failed", error);
        throw error;
    }
}

// Update player currency (diamonds and/or gold)
export async function UpdatePlayerCurrency(id: string, diamond?: number, gold?: number) {
    try {
        const token = getCookie('token');
        const config = token ? {
            headers: {
                'Authorization': `Bearer ${token}`
            }
        } : {};

        const payload: { id: string; diamond?: number; gold?: number } = { id };
        if (diamond !== undefined) payload.diamond = diamond;
        if (gold !== undefined) payload.gold = gold;

        const res = await axiosInstance.put(`/currency/`, payload, config);
        return res.data;
    } catch (error) {
        console.error("UpdatePlayerCurrency failed", error);
        throw error;
    }
}

// Update player resource/item quantity
export async function UpdatePlayerResource(id: string, propsId: string, num: number) {
    try {
        const token = getCookie('token');
        const config = token ? {
            headers: {
                'Authorization': `Bearer ${token}`
            }
        } : {};

        const payload = {
            id,
            propsId,
            num
        };

        const res = await axiosInstance.put(`/resources/`, payload, config);
        return res.data;
    } catch (error) {
        console.error("UpdatePlayerResource failed", error);
        throw error;
    }
}

// Add new item to player
export async function AddPlayerResource(id: string, propsName: string, num: number) {
    try {
        const token = getCookie('token');
        const config = token ? {
            headers: {
                'Authorization': `Bearer ${token}`
            }
        } : {};

        const payload = {
            id,
            props: {
                name: propsName,
                num
            }
        };

        const res = await axiosInstance.post(`/resources/`, payload, config);
        return res.data;
    } catch (error) {
        console.error("AddPlayerResource failed", error);
        throw error;
    }
}

// Delete player resource/item
export async function DeletePlayerResource(playerId: string, propsId: string) {
    try {
        const token = getCookie('token');
        const config = token ? {
            headers: {
                'Authorization': `Bearer ${token}`
            }
        } : {};

        const res = await axiosInstance.delete(`/resources/${playerId}?propsId=${propsId}`, config);
        return res.data;
    } catch (error) {
        console.error("DeletePlayerResource failed", error);
        throw error;
    }
}

// Get all props from shop
export async function GetAllProps() {
    try {
        const token = getCookie('token');
        const config = token ? {
            headers: {
                'Authorization': `Bearer ${token}`
            }
        } : {};

        const res = await shopAxiosInstance.get(`/shop`, config);
        return res.data;
    } catch (error) {
        console.error("GetAllProps failed", error);
        throw error;
    }
}
