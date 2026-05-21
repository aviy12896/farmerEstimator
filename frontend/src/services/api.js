import axios from 'axios';

const api = axios.create({
  baseURL: 'http://localhost:8080/api/tasks',
});

export const getTasks = () => api.get('/');
export const createTask = (task) => api.post('/', task);
export const updateTask = (id, task) => api.put(`/${id}`, task);
export const deleteTask = (id) => api.delete(`/${id}`);

export default api;
