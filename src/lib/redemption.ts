import axios from 'axios';

const axiosInstance = axios.create({
    baseURL: "http://localhost:8080/redemptioncode",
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

export interface RedemptionCode {
  redemptionCode: string;
  diamond: number;
}

export interface ApiResponse<T> {
  statusCode: number;
  message?: string;
  data?: T;
}

export interface GetRedemptionCodesResponse {
  count: number;
  data: RedemptionCode[];
}

export interface CreateRedemptionCodeRequest {
  diamond: number;
  num: number;
}

export interface CreateRedemptionCodeResponse {
  data: {
    diamond: number;
    codes: string[];
  }[];
}

// Get all redemption codes
export async function GetRedemptionCodes(): Promise<ApiResponse<GetRedemptionCodesResponse>> {
  try {
    const token = getCookie('token');

    const config = token ? {
      headers: {
        'Authorization': `Bearer ${token}`
      }
    } : {};

    const response = await axiosInstance.get('', config);
    return response.data;
  } catch (error) {
    console.error('Error fetching redemption codes:', error);
    throw error;
  }
}

// Create new redemption codes
export async function CreateRedemptionCodes(requests: CreateRedemptionCodeRequest[]): Promise<ApiResponse<CreateRedemptionCodeResponse>> {
  try {
    const token = getCookie('token');

    const config = token ? {
      headers: {
        'Authorization': `Bearer ${token}`
      }
    } : {};

    const response = await axiosInstance.post('', { data: requests }, config);
    return response.data;
  } catch (error) {
    console.error('Error creating redemption codes:', error);
    throw error;
  }
}

// Delete a redemption code
export async function DeleteRedemptionCode(code: string): Promise<ApiResponse<void>> {
  try {
    const token = getCookie('token');

    const config = token ? {
      headers: {
        'Authorization': `Bearer ${token}`
      }
    } : {};

    const response = await axiosInstance.delete(`/${code}`, config);
    return response.data;
  } catch (error) {
    console.error('Error deleting redemption code:', error);
    throw error;
  }
}
