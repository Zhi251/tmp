import { createApiInstance } from './api';

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'https://api.zhienw.com';
const axiosInstance = createApiInstance(API_BASE_URL);

// Get all tickets
export async function GetAllTickets() {
    try {
        const res = await axiosInstance.get('/customer-service-tickets/admin/tricket');
        return res.data;
    } catch (error) {
        console.error("GetAllTickets failed", error);
        throw error;
    }
}

// Get single ticket by ID
export async function GetTicketById(id: string) {
    try {
        const res = await axiosInstance.get(`/customer-service-tickets/admin/tricket/${id}`);
        return res.data;
    } catch (error) {
        console.error("GetTicketById failed", error);
        throw error;
    }
}

// Get ticket comments
export async function GetTicketComments(ticketId: string) {
    try {
        const res = await axiosInstance.get(`/customer-service-tickets/tickets/${ticketId}/comments`);
        return res.data;
    } catch (error) {
        console.error("GetTicketComments failed", error);
        throw error;
    }
}

// Add comment to ticket
export async function AddTicketComment(ticketId: string, comment: string) {
    try {
        const res = await axiosInstance.post(`/customer-service-tickets/tickets/${ticketId}/comments`,
            { comment }
        );
        return res.data;
    } catch (error) {
        console.error("AddTicketComment failed", error);
        throw error;
    }
}

// Update ticket status
export async function UpdateTicketStatus(ticketId: string, status: 'OPEN' | 'IN_PROGRESS' | 'CLOSE') {
    try {
        const res = await axiosInstance.put(`/customer-service-tickets/admin/tricket/${ticketId}`,
            { status }
        );
        return res.data;
    } catch (error) {
        console.error("UpdateTicketStatus failed", error);
        throw error;
    }
}

// Delete ticket
export async function DeleteTicket(ticketId: string) {
    try {
        const res = await axiosInstance.delete(`/customer-service-tickets/admin/tricket/${ticketId}`);
        return res.data;
    } catch (error) {
        console.error("DeleteTicket failed", error);
        throw error;
    }
}
