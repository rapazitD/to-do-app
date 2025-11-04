import axios from 'axios';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

// Get all todos
export const getTodos = async () => {
  const response = await axios.get(`${API_URL}/todos`);
  return response.data;
};

// Get single todo
export const getTodoById = async (id) => {
  const response = await axios.get(`${API_URL}/todos/${id}`);
  return response.data;
};

// Create new todo
export const createTodo = async (todoData) => {
  const response = await axios.post(`${API_URL}/todos`, todoData);
  return response.data;
};

// Update todo
export const updateTodo = async (id, updates) => {
  const response = await axios.put(`${API_URL}/todos/${id}`, updates);
  return response.data;
};

// Delete todo
export const deleteTodo = async (id) => {
  const response = await axios.delete(`${API_URL}/todos/${id}`);
  return response.data;
};

// Toggle todo completion
export const toggleTodo = async (id) => {
  const response = await axios.patch(`${API_URL}/todos/${id}/toggle`);
  return response.data;
};
