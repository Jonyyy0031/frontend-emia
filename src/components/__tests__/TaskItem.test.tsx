import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { TaskItem } from "../TaskItem";
import type { Task } from "../../types/task.types";

const mockTask: Task = {
  id: "1",
  titulo: "Tarea de prueba",
  completada: false,
  created_at: "2024-01-01T00:00:00Z",
  updated_at: "2024-01-01T00:00:00Z",
};

describe("TaskItem", () => {
  it("renders task title", () => {
    const mockOnToggle = jest.fn();
    const mockOnDelete = jest.fn();

    render(
      <TaskItem
        task={mockTask}
        onToggle={mockOnToggle}
        onDelete={mockOnDelete}
      />
    );

    expect(screen.getByTestId("task-title-1")).toHaveTextContent(
      "Tarea de prueba"
    );
  });

  it("shows checkbox checked when task is completed", () => {
    const completedTask = { ...mockTask, completada: true };
    const mockOnToggle = jest.fn();
    const mockOnDelete = jest.fn();

    render(
      <TaskItem
        task={completedTask}
        onToggle={mockOnToggle}
        onDelete={mockOnDelete}
      />
    );

    const checkbox = screen.getByTestId("task-checkbox-1") as HTMLInputElement;
    expect(checkbox.checked).toBe(true);
  });

  it("shows checkbox unchecked when task is not completed", () => {
    const mockOnToggle = jest.fn();
    const mockOnDelete = jest.fn();

    render(
      <TaskItem
        task={mockTask}
        onToggle={mockOnToggle}
        onDelete={mockOnDelete}
      />
    );

    const checkbox = screen.getByTestId("task-checkbox-1") as HTMLInputElement;
    expect(checkbox.checked).toBe(false);
  });

  it("calls onToggle when checkbox is clicked", async () => {
    const user = userEvent.setup();
    const mockOnToggle = jest.fn();
    const mockOnDelete = jest.fn();

    render(
      <TaskItem
        task={mockTask}
        onToggle={mockOnToggle}
        onDelete={mockOnDelete}
      />
    );

    const checkbox = screen.getByTestId("task-checkbox-1");
    await user.click(checkbox);

    expect(mockOnToggle).toHaveBeenCalledWith("1");
  });

  it("calls onDelete when delete button is clicked", async () => {
    const user = userEvent.setup();
    const mockOnToggle = jest.fn();
    const mockOnDelete = jest.fn();

    render(
      <TaskItem
        task={mockTask}
        onToggle={mockOnToggle}
        onDelete={mockOnDelete}
      />
    );

    const deleteButton = screen.getByTestId("delete-button-1");
    await user.click(deleteButton);

    expect(mockOnDelete).toHaveBeenCalledWith("1");
  });

  it("applies line-through style to completed tasks", () => {
    const completedTask = { ...mockTask, completada: true };
    const mockOnToggle = jest.fn();
    const mockOnDelete = jest.fn();

    render(
      <TaskItem
        task={completedTask}
        onToggle={mockOnToggle}
        onDelete={mockOnDelete}
      />
    );

    const title = screen.getByTestId("task-title-1");
    expect(title).toHaveClass("line-through");
  });
});
