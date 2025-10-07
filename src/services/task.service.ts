import { API_CONFIG } from '../config/api.config';
import type { Task, CreateTaskDTO, UpdateTaskDTO } from '../types/task.types';

interface ApiResponse<T> {
    status: string;
    data: T;
}

class TaskService {
    private baseUrl: string;

    constructor() {
        this.baseUrl = `${API_CONFIG.BASE_URL}${API_CONFIG.ENDPOINTS.TASKS}`;
    }

    async getAllTasks(): Promise<Task[]> {
        const response = await fetch(this.baseUrl, {
            headers: API_CONFIG.HEADERS,
        });

        if (!response.ok) {
            throw new Error('Error al obtener las tareas');
        }

        const result: ApiResponse<Task[]> = await response.json();
        return result.data;
    }

    async createTask(task: CreateTaskDTO): Promise<Task> {
        const response = await fetch(this.baseUrl, {
            method: 'POST',
            headers: API_CONFIG.HEADERS,
            body: JSON.stringify(task),
        });

        if (!response.ok) {
            throw new Error('Error al crear la tarea');
        }

        const result: ApiResponse<Task> = await response.json();
        return result.data;
    }

    async updateTask(id: string, task: UpdateTaskDTO): Promise<Task> {
        const response = await fetch(`${this.baseUrl}/${id}`, {
            method: 'PUT',
            headers: API_CONFIG.HEADERS,
            body: JSON.stringify(task),
        });

        if (!response.ok) {
            throw new Error('Error al actualizar la tarea');
        }

        const result: ApiResponse<Task> = await response.json();
        return result.data;
    }

    async deleteTask(id: string): Promise<void> {
        const response = await fetch(`${this.baseUrl}/${id}`, {
            method: 'DELETE',
            headers: API_CONFIG.HEADERS,
        });

        if (!response.ok) {
            throw new Error('Error al eliminar la tarea');
        }
    }
}

export const taskService = new TaskService();
