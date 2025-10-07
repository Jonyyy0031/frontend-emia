import { renderHook, waitFor } from '@testing-library/react';
import { useTasks } from '../useTasks';
import { taskService } from '../../services/task.service';
import type { Task } from '../../types/task.types';

jest.mock('../../services/task.service');

const mockTasks: Task[] = [
    {
        id: '1',
        titulo: 'Tarea 1',
        completada: false,
        created_at: '2024-01-01T00:00:00Z',
        updated_at: '2024-01-01T00:00:00Z',
    },
];

describe('useTasks', () => {
    beforeEach(() => {
        jest.clearAllMocks();
    });

    it('fetches tasks on mount', async () => {
        (taskService.getAllTasks as jest.Mock).mockResolvedValue(mockTasks);

        const { result } = renderHook(() => useTasks());

        expect(result.current.loading).toBe(true);

        await waitFor(() => {
            expect(result.current.loading).toBe(false);
        });

        expect(result.current.tasks).toEqual(mockTasks);
        expect(taskService.getAllTasks).toHaveBeenCalledTimes(1);
    });

    it('handles fetch error', async () => {
        const errorMessage = 'Error al obtener las tareas';
        (taskService.getAllTasks as jest.Mock).mockRejectedValue(new Error(errorMessage));

        const { result } = renderHook(() => useTasks());

        await waitFor(() => {
            expect(result.current.loading).toBe(false);
        });

        expect(result.current.error).toBe(errorMessage);
    });

    it('adds a new task', async () => {
        const newTask: Task = {
            id: '2',
            titulo: 'Nueva tarea',
            completada: false,
        };

        (taskService.getAllTasks as jest.Mock).mockResolvedValue(mockTasks);
        (taskService.createTask as jest.Mock).mockResolvedValue(newTask);

        const { result } = renderHook(() => useTasks());

        await waitFor(() => {
            expect(result.current.loading).toBe(false);
        });

        await result.current.addTask({ titulo: 'Nueva tarea' });

        await waitFor(() => {
            expect(result.current.tasks).toHaveLength(2);
            expect(result.current.tasks[1]).toEqual(newTask);
        });
    });

    it('updates a task', async () => {
        const updatedTask: Task = {
            ...mockTasks[0],
            completada: true,
        };

        (taskService.getAllTasks as jest.Mock).mockResolvedValue(mockTasks);
        (taskService.updateTask as jest.Mock).mockResolvedValue(updatedTask);

        const { result } = renderHook(() => useTasks());

        await waitFor(() => {
            expect(result.current.loading).toBe(false);
        });

        await result.current.updateTask('1', { completada: true });

        await waitFor(() => {
            expect(result.current.tasks[0].completada).toBe(true);
        });
    });

    it('deletes a task', async () => {
        (taskService.getAllTasks as jest.Mock).mockResolvedValue(mockTasks);
        (taskService.deleteTask as jest.Mock).mockResolvedValue(undefined);

        const { result } = renderHook(() => useTasks());

        await waitFor(() => {
            expect(result.current.loading).toBe(false);
        });

        await result.current.deleteTask('1');

        await waitFor(() => {
            expect(result.current.tasks).toHaveLength(0);
        });
    });

    it('toggles a task', async () => {
        const updatedTask: Task = {
            ...mockTasks[0],
            completada: true,
        };

        (taskService.getAllTasks as jest.Mock).mockResolvedValue(mockTasks);
        (taskService.updateTask as jest.Mock).mockResolvedValue(updatedTask);

        const { result } = renderHook(() => useTasks());

        await waitFor(() => {
            expect(result.current.loading).toBe(false);
        });

        await result.current.toggleTask('1');

        await waitFor(() => {
            expect(result.current.tasks[0].completada).toBe(true);
        });
    });
});
