import axios from 'axios';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor
api.interceptors.request.use(
  (config) => {
    console.log(`Making ${config.method?.toUpperCase()} request to ${config.url}`);
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor
api.interceptors.response.use(
  (response) => {
    return response;
  },
  (error) => {
    console.error('API Error:', error.response?.data || error.message);
    return Promise.reject(error);
  }
);

export const todoAPI = {
  // Get all todos
  getAllTodos: () => api.get('/todos'),
  
  // Get a specific todo
  getTodo: (id) => api.get(`/todos/${id}`),
  
  // Create a new todo
  createTodo: (todoData) => api.post('/todos', todoData),
  
  // Update a todo
  updateTodo: (id, todoData) => api.put(`/todos/${id}`, todoData),
  
  // Delete a todo
  deleteTodo: (id) => api.delete(`/todos/${id}`),
  
  // Toggle todo completion status
  toggleTodo: (id) => api.patch(`/todos/${id}/toggle`),
};

export default api;
