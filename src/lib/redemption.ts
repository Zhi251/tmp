import { createApiInstance } from './api';

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'https://api.zhienw.com';
const axiosInstance = createApiInstance(`${API_BASE_URL}/redemptioncode`);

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
    const response = await axiosInstance.get('');
    return response.data;
  } catch (error) {
    console.error('Error fetching redemption codes:', error);
    throw error;
  }
}

// Create new redemption codes
export async function CreateRedemptionCodes(requests: CreateRedemptionCodeRequest[]): Promise<ApiResponse<CreateRedemptionCodeResponse>> {
  try {
    const response = await axiosInstance.post('', { data: requests });
    return response.data;
  } catch (error) {
    console.error('Error creating redemption codes:', error);
    throw error;
  }
}

// Delete a redemption code
export async function DeleteRedemptionCode(code: string): Promise<ApiResponse<void>> {
  try {
    const response = await axiosInstance.delete(`/${code}`);
    return response.data;
  } catch (error) {
    console.error('Error deleting redemption code:', error);
    throw error;
  }
}
