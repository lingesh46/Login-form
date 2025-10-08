// services/ApiService.js
import axios from "axios";

const API_URL = "https://localhost:7044/api/User";

// GET all users
export const fetchAllUsers = () => {
    debugger
  return axios.get(`${API_URL}/Read`);
};

// GET user by ID
export const getUserById = (id) => {
  return axios.get(`${API_URL}/${id}`);
};

// DELETE user by ID
export const deleteUserById = (useId) => axios.delete(`${API_URL}/${useId}`); 

// CREATE user
export const createUser = (data) => {
    
  return axios.post(`${API_URL}`, data);
};
export const updateUserById = (data) => {
    
  return axios.put(`${API_URL}/Update`, data);
};
// UPDATE user
//export const updateUserById = (useId) => axios.put(`${API_URL}/Update/${useId}`);
; // ✅ matches backend

