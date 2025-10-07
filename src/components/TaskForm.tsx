import React, { useState } from "react";
import type { CreateTaskDTO } from "../types/task.types";

interface TaskFormProps {
  onSubmit: (task: CreateTaskDTO) => Promise<unknown>;
}

export const TaskForm: React.FC<TaskFormProps> = ({ onSubmit }) => {
  const [titulo, setTitulo] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!titulo.trim()) {
      return;
    }

    setIsSubmitting(true);
    try {
      await onSubmit({ titulo: titulo.trim() });
      setTitulo("");
    } catch (error) {
      console.error("Error al crear la tarea:", error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="mb-6">
      <div className="flex gap-2">
        <input
          type="text"
          value={titulo}
          onChange={(e) => setTitulo(e.target.value)}
          placeholder="Nueva tarea..."
          className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          disabled={isSubmitting}
          data-testid="task-input"
        />
        <button
          type="submit"
          disabled={isSubmitting || !titulo.trim()}
          className="px-6 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors"
          data-testid="submit-button"
        >
          {isSubmitting ? "Agregando..." : "Agregar"}
        </button>
      </div>
    </form>
  );
};
