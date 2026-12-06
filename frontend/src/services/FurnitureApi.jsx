import axios from "axios";

const API_URL = "http://localhost:5000/api/furniture";

// Axios instance
const api = axios.create({
    baseURL: API_URL
});

// GET - Get all furniture
export const getFurniture = async () => {
    const response = await api.get("/");
    return response.data;
};

// GET - Get furniture by ID
export const getFurnitureById = async (id) => {
    const response = await api.get(`/${id}`);
    return response.data;
};

// POST - Add furniture
export const addFurniture = async (furniture) => {
    const response = await api.post("/", furniture);
    return response.data;
};

// PUT - Update furniture
export const updateFurniture = async (id, furniture) => {
    const response = await api.put(`/${id}`, furniture);
    return response.data;
};

// DELETE - Delete furniture
export const deleteFurniture = async (id) => {
    const response = await api.delete(`/${id}`);
    return response.data;
};

// REGISTER
export const registerStudent = async (user) => {
    const response = await api.post("/register", user);
    return response.data;
};

// LOGIN
export const loginUser = async (user) => {
    const response = await api.post("/login", user);
    return response.data;
};

export default api;