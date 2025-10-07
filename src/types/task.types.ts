export interface Task {
    id: string;
    titulo: string;
    completada: boolean;
    created_at?: string;
    updated_at?: string;
}

export interface CreateTaskDTO {
    titulo: string;
    completada?: boolean;
}

export interface UpdateTaskDTO {
    titulo?: string;
    completada?: boolean;
}
