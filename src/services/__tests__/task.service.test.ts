import { taskService } from '../task.service';
import type { Task, CreateTaskDTO, UpdateTaskDTO } from '../../types/task.types';

globalThis.fetch = jest.fn() as jest.Mock;

describe('TaskService', () => {
    beforeEach(() => {
        jest.clearAllMocks();
    });

    describe('getAllTasks', () => {
        it('fetches all tasks successfully', async () => {
            const mockTasks: Task[] = [
                { id: '1', titulo: 'Tarea 1', completada: false },
            ];

            (globalThis.fetch as jest.Mock).mockResolvedValueOnce({
                ok: true,
                json: async () => ({ status: 'success', data: mockTasks }),
            });

            const result = await taskService.getAllTasks();

            expect(result).toEqual(mockTasks);
            expect(globalThis.fetch).toHaveBeenCalledWith(
                expect.stringContaining('/api/tareas'),
                expect.any(Object)
            );
        });

        it('throws error when fetch fails', async () => {
            (globalThis.fetch as jest.Mock).mockResolvedValueOnce({
                ok: false,
            });

            await expect(taskService.getAllTasks()).rejects.toThrow('Error al obtener las tareas');
        });
    });

    describe('createTask', () => {
        it('creates a task successfully', async () => {
            const newTask: CreateTaskDTO = { titulo: 'Nueva tarea' };
            const createdTask: Task = { id: '1', titulo: 'Nueva tarea', completada: false };

            (globalThis.fetch as jest.Mock).mockResolvedValueOnce({
                ok: true,
                json: async () => ({ status: 'success', data: createdTask }),
            });

            const result = await taskService.createTask(newTask);

            expect(result).toEqual(createdTask);
            expect(globalThis.fetch).toHaveBeenCalledWith(
                expect.stringContaining('/api/tareas'),
                expect.objectContaining({
                    method: 'POST',
                    body: JSON.stringify(newTask),
                })
            );
        });

        it('throws error when creation fails', async () => {
            (globalThis.fetch as jest.Mock).mockResolvedValueOnce({
                ok: false,
            });

            await expect(taskService.createTask({ titulo: 'test' })).rejects.toThrow('Error al crear la tarea');
        });
    });

    describe('updateTask', () => {
        it('updates a task successfully', async () => {
            const updateData: UpdateTaskDTO = { completada: true };
            const updatedTask: Task = { id: '1', titulo: 'Tarea', completada: true };

            (globalThis.fetch as jest.Mock).mockResolvedValueOnce({
                ok: true,
                json: async () => ({ status: 'success', data: updatedTask }),
            });

            const result = await taskService.updateTask('1', updateData);

            expect(result).toEqual(updatedTask);
            expect(globalThis.fetch).toHaveBeenCalledWith(
                expect.stringContaining('/api/tareas/1'),
                expect.objectContaining({
                    method: 'PUT',
                    body: JSON.stringify(updateData),
                })
            );
        });

        it('throws error when update fails', async () => {
            (globalThis.fetch as jest.Mock).mockResolvedValueOnce({
                ok: false,
            });

            await expect(taskService.updateTask('1', { completada: true })).rejects.toThrow('Error al actualizar la tarea');
        });
    });

    describe('deleteTask', () => {
        it('deletes a task successfully', async () => {
            (globalThis.fetch as jest.Mock).mockResolvedValueOnce({
                ok: true,
            });

            await taskService.deleteTask('1');

            expect(globalThis.fetch).toHaveBeenCalledWith(
                expect.stringContaining('/api/tareas/1'),
                expect.objectContaining({
                    method: 'DELETE',
                })
            );
        });

        it('throws error when deletion fails', async () => {
            (globalThis.fetch as jest.Mock).mockResolvedValueOnce({
                ok: false,
            });

            await expect(taskService.deleteTask('1')).rejects.toThrow('Error al eliminar la tarea');
        });
    });
});
