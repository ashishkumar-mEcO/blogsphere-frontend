import axios from 'axios';

const API = axios.create({
    baseURL: 'https://blogsphere-production-b899.up.railway.app/api'
});

// Add JWT token to every request automatically
API.interceptors.request.use((config) => {
    const token = localStorage.getItem('token');
    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
});

export default API;