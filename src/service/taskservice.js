import axios from "axios";

const API_URL = "http://127.0.0.1:8000/tasks/";

// Get all tasks
export const getTasks = () => axios.get(API_URL).then(res => res.data);

// Create new task
export const createTask = (task) => axios.post(API_URL, task).then(res => res.data);

// Update task
export const updateTask = (id, task) =>
  axios.put(`${API_URL}${id}/`, task).then(res => res.data);

// Delete task
export const deleteTask = (id) =>
  axios.delete(`${API_URL}${id}/`).then(res => res.data);
