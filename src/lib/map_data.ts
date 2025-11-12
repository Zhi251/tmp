import { createApiInstance } from './api';
import * as pako from 'pako';

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'https://api.zhienw.com';
const axiosInstance = createApiInstance(`${API_BASE_URL}/maps`);

// Helper function to decompress Base64 gzip data
function decompressBase64Gzip(base64Data: string): string {
    try {
        // Decode Base64 to binary string
        const binaryString = atob(base64Data);

        // Convert binary string to Uint8Array
        const bytes = new Uint8Array(binaryString.length);
        for (let i = 0; i < binaryString.length; i++) {
            bytes[i] = binaryString.charCodeAt(i);
        }

        // Decompress using pako
        return pako.inflate(bytes, { to: 'string' });
    } catch (error) {
        console.error('Decompression failed:', error);
        throw new Error('無法解壓縮地圖資料');
    }
}

// Helper function to download text file
function downloadTextFile(filename: string, content: string): void {
    const blob = new Blob([content], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
}

// Helper function to download zip file
async function downloadZipFile(filename: string, files: Array<{ name: string; content: string }>): Promise<void> {
    try {
        const JSZip = (await import('jszip')).default;
        const zip = new JSZip();

        // Add all files to zip
        files.forEach(file => {
            zip.file(file.name, file.content);
        });

        // Generate zip file
        const blob = await zip.generateAsync({ type: 'blob' });
        const url = URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        link.download = filename;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        URL.revokeObjectURL(url);
    } catch (error) {
        console.error('Failed to create zip file:', error);
        throw new Error('無法建立 ZIP 檔案');
    }
}

interface MapUploadResult {
    id: string;
    name: string;
    success: boolean;
    errorMessage: string | null;
}

interface MapUploadResponse {
    statuscode: number;
    data: {
        count: number;
        data: MapUploadResult[];
    };
}

interface MapInfo {
    id: string;
    mapname: string;
}

interface GetMapsResponse {
    statusCode: number;
    data: {
        count: number;
        data: MapInfo[];
    };
}

interface MapDownloadData {
    id: string;
    mapname: string;
    compressedData: string;
}

interface SingleMapDownloadResponse {
    statusCode: number;
    data: MapDownloadData;
}

interface BatchMapDownloadResponse {
    statusCode: number;
    data: {
        count: number;
        data: MapDownloadData[];
    };
}

// Upload new maps
export async function UploadMaps(files: File[]): Promise<MapUploadResponse> {
    try {
        const formData = new FormData();
        files.forEach(file => {
            formData.append('files', file);
        });

        const res = await axiosInstance.post('/newmap', formData, {
            headers: {
                'Content-Type': 'multipart/form-data',
            }
        });
        return res.data;
    } catch (error) {
        console.error("UploadMaps failed", error);
        throw error;
    }
}

// Delete a map
export async function DeleteMap(mapId: string): Promise<void> {
    try {
        await axiosInstance.delete(`/${mapId}`);
    } catch (error) {
        console.error("DeleteMap failed", error);
        throw error;
    }
}

// Get all maps
export async function GetAllMaps(): Promise<GetMapsResponse> {
    try {
        const res = await axiosInstance.get('/');
        return res.data;
    } catch (error) {
        console.error("GetAllMaps failed", error);
        throw error;
    }
}

// Download single map
export async function DownloadSingleMap(mapId: string): Promise<void> {
    try {
        const res = await axiosInstance.get<SingleMapDownloadResponse>('/', {
            params: {
                id: mapId
            }
        });

        if (res.data.statusCode === 1) {
            const { mapname, compressedData } = res.data.data;

            // Decompress the data
            const decompressedContent = decompressBase64Gzip(compressedData);

            // Download as text file
            downloadTextFile(mapname, decompressedContent);
        } else {
            throw new Error('下載地圖失敗');
        }
    } catch (error) {
        console.error("DownloadSingleMap failed", error);
        throw error;
    }
}

// Batch download maps
export async function BatchDownloadMaps(mapIds: string[]): Promise<void> {
    try {
        const res = await axiosInstance.post<BatchMapDownloadResponse>('/dowload/', {
            data: mapIds
        });

        if (res.data.statusCode === 1) {
            const maps = res.data.data.data;

            // Decompress all maps
            const files = maps.map(map => ({
                name: map.mapname,
                content: decompressBase64Gzip(map.compressedData)
            }));

            // Download as zip
            await downloadZipFile('maps.zip', files);
        } else {
            throw new Error('批次下載地圖失敗');
        }
    } catch (error) {
        console.error("BatchDownloadMaps failed", error);
        throw error;
    }
}
