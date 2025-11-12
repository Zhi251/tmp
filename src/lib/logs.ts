import { apiInstance } from './api';

export interface LogEntry {
  id: string;
  username: string;
  role: string;
  method: string;
  path: string;
  action: string;
  params: string;
  ipAddress: string;
  status: string;
  errorMessage: string | null;
  createdDate: string;
}

export async function getLogs(): Promise<LogEntry[]> {
  const response = await apiInstance.get<LogEntry[]>('/status/log');
  return response.data;
}

