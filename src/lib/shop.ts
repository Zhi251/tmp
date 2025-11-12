import { createApiInstance } from './api';

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'https://api.zhienw.com';
const axiosInstance = createApiInstance(`${API_BASE_URL}/website/props`);

// Get all shop items
export async function GetShopItems() {
    try {
        const res = await axiosInstance.get('/shop');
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

        const res = await axiosInstance.put('/shop', requestBody);
        return res.data;
    } catch (error) {
        console.error("UpdateShopItem failed", error);
        throw error;
    }
}

// Toggle shop item visibility (上架/下架)
export async function ToggleShopItemView(propsId: string, view: boolean) {
    try {
        const requestBody = {
            propsId,
            view
        };

        const res = await axiosInstance.put('/shop', requestBody);
        return res.data;
    } catch (error) {
        console.error("ToggleShopItemView failed", error);
        throw error;
    }
}
