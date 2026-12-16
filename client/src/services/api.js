import axios from "axios";

export const createApiClient = () => axios.create({
    baseURL: "/api",
    withCredentials: true,
});

const api = createApiClient();

export default api;