import axios from "axios";

const API = axios.create({
  baseURL: "https://jsonplaceholder.typicode.com",
  timeout: 10000,
});

// fetch list
export const fetchUsers = () => API.get("/users");

// fetch single
export const fetchUser = (id) => API.get(`/users/${id}`);

// create (POST)
export const createUser = (data) => API.post("/users", data);

// update (PUT)
export const updateUser = (id, data) => API.put(`/users/${id}`, data);

// delete
export const deleteUser = (id) => API.delete(`/users/${id}`);
