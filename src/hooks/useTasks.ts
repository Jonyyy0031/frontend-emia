import { useState, useEffect, useCallback } from 'react';
import { taskService } from '../services/task.service';
import type { Task, CreateTaskDTO, UpdateTaskDTO } from '../types/task.types';

export const useTasks = () => {
    const [tasks, setTasks] = useState<Task[]>([]);
    const [loading, setLoading] = useState<boolean>(true);
    const [error, setError] = useState<string | null>(null);

    const fetchTasks = useCallback(async () => {
        try {
            setLoading(true);
            setError(null);
            const data = await taskService.getAllTasks();
            setTasks(data);
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Error desconocido');
        } finally {
            setLoading(false);
        }
    }, []);

    const addTask = async (task: CreateTaskDTO) => {
        try {
            setError(null);
            const newTask = await taskService.createTask(task);
            setTasks((prev) => [...prev, newTask]);
            return newTask;
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Error al crear la tarea');
            throw err;
        }
    };

    const updateTask = async (id: string, task: UpdateTaskDTO) => {
        try {
            setError(null);
            const updatedTask = await taskService.updateTask(id, task);
            setTasks((prev) =>
                prev.map((t) => (t.id === id ? updatedTask : t))
            );
            return updatedTask;
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Error al actualizar la tarea');
            throw err;
        }
    };

    const deleteTask = async (id: string) => {
        try {
            setError(null);
            await taskService.deleteTask(id);
            setTasks((prev) => prev.filter((t) => t.id !== id));
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Error al eliminar la tarea');
            throw err;
        }
    };

    const toggleTask = async (id: string) => {
        const task = tasks.find((t) => t.id === id);
        if (task) {
            await updateTask(id, { completada: !task.completada });
        }
    };

    useEffect(() => {
        fetchTasks();
    }, [fetchTasks]);

    return {
        tasks,
        loading,
        error,
        addTask,
        updateTask,
        deleteTask,
        toggleTask,
        refetch: fetchTasks,
    };
};
