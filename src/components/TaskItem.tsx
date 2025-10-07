import React from "react";
import type { Task } from "../types/task.types";

interface TaskItemProps {
  task: Task;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
}

export const TaskItem: React.FC<TaskItemProps> = ({
  task,
  onToggle,
  onDelete,
}) => {
  return (
    <div className="flex items-center gap-3 p-4 bg-white border border-gray-200 rounded-lg hover:shadow-md transition-shadow">
      <input
        type="checkbox"
        checked={task.completada}
        onChange={() => onToggle(task.id)}
        className="w-5 h-5 text-blue-500 border-gray-300 rounded focus:ring-2 focus:ring-blue-500 cursor-pointer"
        data-testid={`task-checkbox-${task.id}`}
      />
      <span
        className={`flex-1 ${
          task.completada ? "line-through text-gray-400" : "text-gray-800"
        }`}
        data-testid={`task-title-${task.id}`}
      >
        {task.titulo}
      </span>
      <button
        onClick={() => onDelete(task.id)}
        className="px-3 py-1 text-red-500 hover:bg-red-50 rounded transition-colors"
        data-testid={`delete-button-${task.id}`}
      >
        Eliminar
      </button>
    </div>
  );
};
