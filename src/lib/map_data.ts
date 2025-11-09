import axios from 'axios';

const axiosInstance = axios.create({
    baseURL: "http://localhost:8080/maps",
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

        // Decompress using pako (we'll need to install this)
        const pako = require('pako');
        const decompressed = pako.inflate(bytes, { to: 'string' });

        return decompressed;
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
        const token = getCookie('token');

        const formData = new FormData();
        files.forEach(file => {
            formData.append('files', file);
        });

        const config = {
            headers: {
                'Content-Type': 'multipart/form-data',
                ...(token ? { 'Authorization': `Bearer ${token}` } : {})
            }
        };

        const res = await axiosInstance.post('/newmap', formData, config);
        return res.data;
    } catch (error) {
        console.error("UploadMaps failed", error);
        throw error;
    }
}

// Delete a map
export async function DeleteMap(mapId: string): Promise<void> {
    try {
        const token = getCookie('token');

        const config = token ? {
            headers: {
                'Authorization': `Bearer ${token}`
            }
        } : {};

        await axiosInstance.delete(`/${mapId}`, config);
    } catch (error) {
        console.error("DeleteMap failed", error);
        throw error;
    }
}

// Get all maps
export async function GetAllMaps(): Promise<GetMapsResponse> {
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
        console.error("GetAllMaps failed", error);
        throw error;
    }
}

// Download single map
export async function DownloadSingleMap(mapId: string): Promise<void> {
    try {
        const token = getCookie('token');

        const config = token ? {
            headers: {
                'Authorization': `Bearer ${token}`
            },
            params: {
                id: mapId
            }
        } : {
            params: {
                id: mapId
            }
        };

        const res = await axiosInstance.get<SingleMapDownloadResponse>('/', config);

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
        const token = getCookie('token');

        const config = token ? {
            headers: {
                'Authorization': `Bearer ${token}`
            }
        } : {};

        const res = await axiosInstance.post<BatchMapDownloadResponse>('/dowload/', {
            data: mapIds
        }, config);

        if (res.data.statusCode === 1) {
            const maps = res.data.data.data;

            // Decompress all maps
            const files = maps.map(map => ({
                name: map.mapname,
                content: decompressBase64Gzip(map.compressedData)
            }));

            // Download as zip file
            const timestamp = new Date().toISOString().replace(/[:.]/g, '-').slice(0, -5);
            await downloadZipFile(`maps_${timestamp}.zip`, files);
        } else {
            throw new Error('批量下載地圖失敗');
        }
    } catch (error) {
        console.error("BatchDownloadMaps failed", error);
        throw error;
    }
}
