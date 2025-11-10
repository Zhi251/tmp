import { apiInstance } from './api';

export interface StatusInfo {
  onlinePlayers: number;
  newPlayersToday: number;
  growthRate: number;
  cpuUsage: number;
}

export async function getStatusInfo(): Promise<StatusInfo> {
  const response = await apiInstance.get<StatusInfo>('/status/info');
  return response.data;
}

