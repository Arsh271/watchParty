import axios from "axios";

export const createApiClient = () => axios.create({
    baseURL: import.meta.env.VITE_API_KEY || "/api",
    withCredentials: true,
});

const api = createApiClient();

export default api;