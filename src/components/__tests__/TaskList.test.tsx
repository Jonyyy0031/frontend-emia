import { render, screen } from "@testing-library/react";
import { TaskList } from "../TaskList";
import type { Task } from "../../types/task.types";

const mockTasks: Task[] = [
  {
    id: "1",
    titulo: "Tarea 1",
    completada: false,
    created_at: "2024-01-01T00:00:00Z",
    updated_at: "2024-01-01T00:00:00Z",
  },
  {
    id: "2",
    titulo: "Tarea 2",
    completada: true,
    created_at: "2024-01-01T00:00:00Z",
    updated_at: "2024-01-01T00:00:00Z",
  },
];

describe("TaskList", () => {
  it("shows loading state", () => {
    const mockOnToggle = jest.fn();
    const mockOnDelete = jest.fn();

    render(
      <TaskList
        tasks={[]}
        loading={true}
        error={null}
        onToggle={mockOnToggle}
        onDelete={mockOnDelete}
      />
    );

    expect(screen.getByTestId("loading")).toBeInTheDocument();
    expect(screen.getByText("Cargando tareas...")).toBeInTheDocument();
  });

  it("shows error state", () => {
    const mockOnToggle = jest.fn();
    const mockOnDelete = jest.fn();

    render(
      <TaskList
        tasks={[]}
        loading={false}
        error="Error al cargar tareas"
        onToggle={mockOnToggle}
        onDelete={mockOnDelete}
      />
    );

    expect(screen.getByTestId("error")).toBeInTheDocument();
    expect(screen.getByText("Error al cargar tareas")).toBeInTheDocument();
  });

  it("shows empty state when no tasks", () => {
    const mockOnToggle = jest.fn();
    const mockOnDelete = jest.fn();

    render(
      <TaskList
        tasks={[]}
        loading={false}
        error={null}
        onToggle={mockOnToggle}
        onDelete={mockOnDelete}
      />
    );

    expect(screen.getByTestId("empty-state")).toBeInTheDocument();
    expect(screen.getByText(/No hay tareas/)).toBeInTheDocument();
  });

  it("renders list of tasks", () => {
    const mockOnToggle = jest.fn();
    const mockOnDelete = jest.fn();

    render(
      <TaskList
        tasks={mockTasks}
        loading={false}
        error={null}
        onToggle={mockOnToggle}
        onDelete={mockOnDelete}
      />
    );

    expect(screen.getByTestId("task-list")).toBeInTheDocument();
    expect(screen.getByTestId("task-title-1")).toHaveTextContent("Tarea 1");
    expect(screen.getByTestId("task-title-2")).toHaveTextContent("Tarea 2");
  });
});
