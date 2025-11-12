import { createApiInstance } from './api';

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'https://api.zhienw.com';
const axiosInstance = createApiInstance(`${API_BASE_URL}/website/props`);
const axiosInstanceNew = createApiInstance(`${API_BASE_URL}/props`);

// Get all items
export async function GetItems() {
    try {
        const res = await axiosInstance.get('/');
        return res.data;
    } catch (error) {
        console.error("GetItems failed", error);
        throw error;
    }
}

// Create new items
export async function CreateItems(props: Array<{
    propsName: string;
    description: string;
    currency: 'GOLD' | 'DIAMOND';
    price: number;
}>) {
    try {
        const requestBody = {
            props
        };

        const res = await axiosInstanceNew.post('/new', requestBody);
        return res.data;
    } catch (error) {
        console.error("CreateItems failed", error);
        throw error;
    }
}

// Update item
export async function UpdateItem(propsId: string, propsName?: string, description?: string) {
    try {
        const requestBody: {
            propsId: string;
            propsName?: string;
            description?: string;
        } = {
            propsId
        };

        if (propsName !== undefined) {
            requestBody.propsName = propsName;
        }
        if (description !== undefined) {
            requestBody.description = description;
        }

        const res = await axiosInstance.put('/', requestBody);
        return res.data;
    } catch (error) {
        console.error("UpdateItem failed", error);
        throw error;
    }
}

// Delete item
export async function DeleteItem(propsId: string) {
    try {
        const res = await axiosInstance.delete(`/${propsId}`);
        return res.data;
    } catch (error) {
        console.error("DeleteItem failed", error);
        throw error;
    }
}
