import axios from 'axios';

const axiosInstance = axios.create({
    baseURL: "http://localhost:8080/auth",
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