import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { TaskForm } from "../TaskForm";

describe("TaskForm", () => {
  it("renders input and button", () => {
    const mockOnSubmit = jest.fn();
    render(<TaskForm onSubmit={mockOnSubmit} />);

    expect(screen.getByTestId("task-input")).toBeInTheDocument();
    expect(screen.getByTestId("submit-button")).toBeInTheDocument();
  });

  it("allows typing in the input", async () => {
    const user = userEvent.setup();
    const mockOnSubmit = jest.fn();
    render(<TaskForm onSubmit={mockOnSubmit} />);

    const input = screen.getByTestId("task-input") as HTMLInputElement;
    await user.type(input, "Nueva tarea");

    expect(input.value).toBe("Nueva tarea");
  });

  it("submits the form with the input value", async () => {
    const user = userEvent.setup();
    const mockOnSubmit = jest.fn().mockResolvedValue(undefined);
    render(<TaskForm onSubmit={mockOnSubmit} />);

    const input = screen.getByTestId("task-input");
    const button = screen.getByTestId("submit-button");

    await user.type(input, "Nueva tarea");
    await user.click(button);

    await waitFor(() => {
      expect(mockOnSubmit).toHaveBeenCalledWith({ titulo: "Nueva tarea" });
    });
  });

  it("clears input after successful submission", async () => {
    const user = userEvent.setup();
    const mockOnSubmit = jest.fn().mockResolvedValue(undefined);
    render(<TaskForm onSubmit={mockOnSubmit} />);

    const input = screen.getByTestId("task-input") as HTMLInputElement;
    const button = screen.getByTestId("submit-button");

    await user.type(input, "Nueva tarea");
    await user.click(button);

    await waitFor(() => {
      expect(input.value).toBe("");
    });
  });

  it("does not submit when input is empty", async () => {
    const user = userEvent.setup();
    const mockOnSubmit = jest.fn();
    render(<TaskForm onSubmit={mockOnSubmit} />);

    const button = screen.getByTestId("submit-button");
    await user.click(button);

    expect(mockOnSubmit).not.toHaveBeenCalled();
  });

  it("disables button when submitting", async () => {
    const user = userEvent.setup();
    const mockOnSubmit = jest.fn(
      () => new Promise((resolve) => setTimeout(resolve, 100))
    );
    render(<TaskForm onSubmit={mockOnSubmit} />);

    const input = screen.getByTestId("task-input");
    const button = screen.getByTestId("submit-button");

    await user.type(input, "Nueva tarea");
    await user.click(button);

    expect(button).toBeDisabled();
  });
});
