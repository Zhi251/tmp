import axios from 'axios';

const axiosInstance = axios.create({
    baseURL: "http://localhost:8080/website/props",
    headers: {
        'Content-Type': 'application/json',
    },
    timeout: 60000,
})

const axiosInstanceNew = axios.create({
    baseURL: "http://localhost:8080/props",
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

// Get all items
export async function GetItems() {
    try {
        const token = getCookie('token');
        const config = token ? {
            headers: {
                'Authorization': `Bearer ${token}`
            }
        } : {};

        const res = await axiosInstance.get('/', config);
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
        const token = getCookie('token');

        const requestBody = {
            props
        };

        if (token) {
            const res = await axiosInstanceNew.post('/new', requestBody, {
                headers: {
                    'Authorization': `Bearer ${token}`
                }
            });
            return res.data;
        } else {
            const res = await axiosInstanceNew.post('/new', requestBody);
            return res.data;
        }
    } catch (error) {
        console.error("CreateItems failed", error);
        throw error;
    }
}

// Update item
export async function UpdateItem(propsId: string, propsName?: string, description?: string) {
    try {
        const token = getCookie('token');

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

        if (token) {
            const res = await axiosInstance.put('/', requestBody, {
                headers: {
                    'Authorization': `Bearer ${token}`
                }
            });
            return res.data;
        } else {
            const res = await axiosInstance.put('/', requestBody);
            return res.data;
        }
    } catch (error) {
        console.error("UpdateItem failed", error);
        throw error;
    }
}

// Delete item
export async function DeleteItem(propsId: string) {
    try {
        const token = getCookie('token');

        if (token) {
            const res = await axiosInstance.delete(`/${propsId}`, {
                headers: {
                    'Authorization': `Bearer ${token}`
                }
            });
            return res.data;
        } else {
            const res = await axiosInstance.delete(`/${propsId}`);
            return res.data;
        }
    } catch (error) {
        console.error("DeleteItem failed", error);
        throw error;
    }
}
