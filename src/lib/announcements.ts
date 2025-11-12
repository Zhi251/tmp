import { createApiInstance } from './api';

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'https://api.zhienw.com';
const axiosInstance = createApiInstance(API_BASE_URL);

// Get all announcements
export async function GetAnnouncements() {
    try {
        const res = await axiosInstance.get('/announcement/web');
        return res.data;
    } catch (error) {
        console.error("GetAnnouncements failed", error);
        throw error;
    }
}

// Get single announcement by ID
export async function GetAnnouncementById(id: string) {
    try {
        const res = await axiosInstance.get(`/announcement/web/${id}`);
        return res.data;
    } catch (error) {
        console.error("GetAnnouncementById failed", error);
        throw error;
    }
}

// Create new announcement
export async function CreateAnnouncement(title: string, content: string) {
    try {
        const requestBody = {
            title,
            content
        };

        console.log('Creating announcement:', requestBody);
        const res = await axiosInstance.post('/announcement', requestBody);
        console.log('Create response:', res.data);
        return res.data;
    } catch (error) {
        console.error("CreateAnnouncement failed", error);
        throw error;
    }
}

// Update announcement
export async function UpdateAnnouncement(id: string, title?: string, content?: string) {
    try {
        const requestBody: { id: string; title?: string; content?: string } = { id };

        if (title !== undefined) requestBody.title = title;
        if (content !== undefined) requestBody.content = content;

        console.log('Updating announcement:', requestBody);
        const res = await axiosInstance.put('/announcement', requestBody);
        console.log('Update response:', res.data);
        return res.data;
    } catch (error) {
        console.error("UpdateAnnouncement failed", error);
        throw error;
    }
}

// Delete announcement
export async function DeleteAnnouncement(id: string) {
    try {
        console.log('Deleting announcement:', id);
        const res = await axiosInstance.delete(`/announcement/${id}`);
        console.log('Delete response:', res.data);
        return res.data;
    } catch (error) {
        console.error("DeleteAnnouncement failed", error);
        throw error;
    }
}
