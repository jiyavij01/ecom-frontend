import axios from 'axios';

const API_BASE_URL="http://localhost:9090/api";

const api = axios.create({baseURL: API_BASE_URL});
api.interceptors.request.use(
    (config) => {
        const token = localStorage.getItem("token");
        if(token)
        {
            config.headers["Authorization"]=`Bearer ${token}`;
        }
        return config;
    },
    (error) => {
        return Promise.reject(error);
    }
);

export const registerUser = (userData) => 
{
    return api.post("/auth/register",userData);
}

export const loginUser = (loginData) => 
{
    return api.post("/auth/login",loginData);
}

export const getProtectedData = () => {
    return api.get("/getstudent");
}

export default api;
