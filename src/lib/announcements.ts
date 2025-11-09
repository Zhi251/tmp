import axios from 'axios';

const axiosInstance = axios.create({
    baseURL: "http://localhost:8080",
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

// Get all announcements
export async function GetAnnouncements() {
    try {
        const token = getCookie('token');
        const config = token ? {
            headers: {
                'Authorization': `Bearer ${token}`
            }
        } : {};

        const res = await axiosInstance.get('/announcement/web', config);
        return res.data;
    } catch (error) {
        console.error("GetAnnouncements failed", error);
        throw error;
    }
}

// Get single announcement by ID
export async function GetAnnouncementById(id: string) {
    try {
        const token = getCookie('token');
        const config = token ? {
            headers: {
                'Authorization': `Bearer ${token}`
            }
        } : {};

        const res = await axiosInstance.get(`/announcement/web/${id}`, config);
        return res.data;
    } catch (error) {
        console.error("GetAnnouncementById failed", error);
        throw error;
    }
}

// Create new announcement
export async function CreateAnnouncement(title: string, content: string) {
    try {
        const token = getCookie('token');
        const requestBody = {
            title,
            content
        };

        console.log('Creating announcement:', requestBody);
        console.log('Token exists:', !!token);

        if (token) {
            const res = await axiosInstance.post('/announcement', requestBody, {
                headers: {
                    'Authorization': `Bearer ${token}`
                }
            });
            console.log('Create response:', res.data);
            return res.data;
        } else {
            const res = await axiosInstance.post('/announcement', requestBody);
            console.log('Create response (no token):', res.data);
            return res.data;
        }
    } catch (error) {
        console.error("CreateAnnouncement failed", error);
        if (axios.isAxiosError(error)) {
            console.error('Error response:', error.response?.data);
            console.error('Error status:', error.response?.status);
            console.error('Request body:', error.config?.data);
        }
        throw error;
    }
}

// Update announcement
export async function UpdateAnnouncement(id: string, title?: string, content?: string) {
    try {
        const token = getCookie('token');
        const requestBody: { id: string; title?: string; content?: string } = { id };

        if (title !== undefined) requestBody.title = title;
        if (content !== undefined) requestBody.content = content;

        console.log('Updating announcement:', requestBody);
        console.log('Token exists:', !!token);

        if (token) {
            const res = await axiosInstance.put('/announcement', requestBody, {
                headers: {
                    'Authorization': `Bearer ${token}`
                }
            });
            console.log('Update response:', res.data);
            return res.data;
        } else {
            const res = await axiosInstance.put('/announcement', requestBody);
            console.log('Update response (no token):', res.data);
            return res.data;
        }
    } catch (error) {
        console.error("UpdateAnnouncement failed", error);
        if (axios.isAxiosError(error)) {
            console.error('Error response:', error.response?.data);
            console.error('Error status:', error.response?.status);
            console.error('Request body:', error.config?.data);
        }
        throw error;
    }
}

// Delete announcement
export async function DeleteAnnouncement(id: string) {
    try {
        const token = getCookie('token');

        console.log('Deleting announcement:', id);
        console.log('Token exists:', !!token);
        console.log('Full URL:', `http://localhost:8080/announcement/${id}`);

        const config = token ? {
            headers: {
                'Authorization': `Bearer ${token}`
            }
        } : {};

        const res = await axiosInstance.delete(`/announcement/${id}`, config);
        console.log('Delete response:', res.data);
        return res.data;
    } catch (error) {
        console.error("DeleteAnnouncement failed", error);
        if (axios.isAxiosError(error)) {
            console.error('Error response:', error.response?.data);
            console.error('Error status:', error.response?.status);
            console.error('Error config:', error.config);
        }
        throw error;
    }
}
