import axios from 'axios';

const axiosInstance = axios.create({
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

// Get all shop items
export async function GetShopItems() {
    try {
        const token = getCookie('token');

        const config = token ? {
            headers: {
                'Authorization': `Bearer ${token}`
            }
        } : {};

        const res = await axiosInstance.get('/shop', config);
        return res.data;
    } catch (error) {
        console.error("GetShopItems failed", error);
        throw error;
    }
}

// Update shop item (name, currency, price)
export async function UpdateShopItem(
    propsId: string,
    propsName?: string,
    currency?: string,
    price?: number
) {
    try {
        const token = getCookie('token');

        const requestBody: {
            propsId: string;
            propsName?: string;
            currency?: string;
            price?: number;
        } = {
            propsId
        };

        if (propsName !== undefined) requestBody.propsName = propsName;
        if (currency !== undefined) requestBody.currency = currency;
        if (price !== undefined) requestBody.price = price;

        const config = token ? {
            headers: {
                'Authorization': `Bearer ${token}`
            }
        } : {};

        const res = await axiosInstance.put('/shop', requestBody, config);
        return res.data;
    } catch (error) {
        console.error("UpdateShopItem failed", error);
        throw error;
    }
}

// Toggle shop item visibility (上架/下架)
export async function ToggleShopItemView(propsId: string, view: boolean) {
    try {
        const token = getCookie('token');

        const requestBody = {
            propsId,
            view
        };

        const config = token ? {
            headers: {
                'Authorization': `Bearer ${token}`
            }
        } : {};

        const res = await axiosInstance.put('/shop', requestBody, config);
        return res.data;
    } catch (error) {
        console.error("ToggleShopItemView failed", error);
        throw error;
    }
}

