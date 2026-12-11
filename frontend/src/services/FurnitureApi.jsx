import axios from "axios";

const API_URL = "http://localhost:5000/api/furniture";

// Axios instance with cookie support
const api = axios.create({
    baseURL: API_URL,
    withCredentials: true
});

// GET - Get all furniture
export const getFurniture = async () => {
    const response = await api.get("/");
    return response.data;
};

// GET - Search and filter furniture
export const searchFurniture = async (params) => {
    const response = await api.get("/search", { params });
    return response.data;
};

// GET - Get furniture by ID
export const getFurnitureById = async (id) => {
    const response = await api.get(`/${id}`);
    return response.data;
};

// GET - Get seller info for a furniture item
export const getSellerInfo = async (id) => {
    const response = await api.get(`/${id}/seller`);
    return response.data;
};

// GET - Get my furniture (admin only)
export const getMyFurniture = async () => {
    const response = await api.get("/my-furniture");
    return response.data;
};

// POST - Add furniture (admin only)
export const addFurniture = async (furniture) => {
    const response = await api.post("/", furniture);
    return response.data;
};

// PUT - Update furniture (admin only)
export const updateFurniture = async (id, furniture) => {
    const response = await api.put(`/${id}`, furniture);
    return response.data;
};

// PATCH - Update availability (admin only)
export const updateAvailability = async (id, availability) => {
    const response = await api.patch(`/${id}/availability`, { availability });
    return response.data;
};

// DELETE - Delete furniture (admin only)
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

// LOGOUT
export const logoutUser = async () => {
    const response = await api.post("/logout");
    return response.data;
};

// GET profile
export const getProfile = async () => {
    const response = await api.get("/profile");
    return response.data;
};

// AI SUMMARIZE
export const summarizeTask = async (taskText) => {
    const response = await axios.post(
        "http://localhost:5000/api/ai/summarize",
        { taskText },
        { withCredentials: true }
    );
    return response.data;
};

export default api;
