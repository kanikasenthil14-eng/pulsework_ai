
import axios from "axios";

const API_URL = "http://localhost:5000/api/furniture";

// GET - Get all furniture
export const getFurniture = async () => {
    const response = await axios.get(API_URL);
    return response.data;
};

// POST - Add furniture
export const addFurniture = async (furniture) => {
    const response = await axios.post(API_URL, furniture);
    return response.data;
};

// PUT - Update furniture
export const updateFurniture = async (id, furniture) => {
    const response = await axios.put(`${API_URL}/${id}`, furniture);
    return response.data;
};

// DELETE - Delete furniture
export const deleteFurniture = async (id) => {
    const response = await axios.delete(`${API_URL}/${id}`);
    return response.data;
};
