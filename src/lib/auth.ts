import axios from 'axios';
import Cookies from 'js-cookie';

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'https://api.zhienw.com';

const axiosInstance = axios.create({
    baseURL: `${API_BASE_URL}/auth`,
    headers: {
        'Content-Type': 'application/json',
    },
    timeout: 60000, // 增加到35秒，給後端足夠的處理時間
})

export async function LoginUser(email: string, password: string) {
    try {
        const res=await axiosInstance.post('/login', {
            'email':email,
            'password':password
        });
        return res.data;
    }catch (error) {
        console.error("Login failed",error);
        throw error;
    }
}

// 檢查Token狀態
export async function checkTokenStatus(token: string) {
    try {
        const res = await axiosInstance.get('/token/status', {
            headers: {
                'Authorization': `Bearer ${token}`
            }
        });
        return res.data;
    } catch (error) {
        console.error("Token status check failed", error);
        throw error;
    }
}

// 登出並清除Token
export function logout() {
    Cookies.remove('token');
    Cookies.remove('email');
}
