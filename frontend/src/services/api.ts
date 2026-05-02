import axios from 'axios';
import { Task, PaginatedResponse } from '../types';

const API_BASE_URL = process.env.REACT_APP_API_URL || '/api';

const api = axios.create({
  baseURL: API_BASE_URL,
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token && config.headers) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export const TaskService = {
  getTasksByTeam: async (teamId: string, page = 0, size = 10): Promise<PaginatedResponse<Task>> => {
    const response = await api.get(`/tasks/team/${teamId}?page=${page}&size=${size}`);
    return response.data;
  },
  updateTaskStatus: async (taskId: string, task: Task): Promise<Task> => {
    const response = await api.put(`/tasks/${taskId}`, task);
    return response.data;
  }
};
