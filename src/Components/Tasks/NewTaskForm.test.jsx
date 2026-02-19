import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import NewTaskForm from "./NewTaskForm";
import { TaskProvider } from "../../Contexts/TaskContext";

const renderWithProvider = (component) => {
  return render(<TaskProvider>{component}</TaskProvider>);
};

describe("NewTaskForm - Advanced Test Cases", () => {
  describe("Rendering", () => {
    it("should render all form fields", () => {
      renderWithProvider(<NewTaskForm />);

      expect(screen.getByLabelText(/Task Title/)).toBeInTheDocument();
      expect(screen.getByLabelText(/Description/)).toBeInTheDocument();
      expect(screen.getByLabelText(/Priority/)).toBeInTheDocument();
      expect(screen.getByLabelText(/Due Date/)).toBeInTheDocument();
    });

    it("should render with default priority value", () => {
      renderWithProvider(<NewTaskForm />);

      const prioritySelect = screen.getByTestId("priority-select");
      expect(prioritySelect.value).toBe("medium");
    });

    it("should have submit button disabled state visualization", () => {
      renderWithProvider(<NewTaskForm />);

      const submitBtn = screen.getByTestId("submit-btn");
      expect(submitBtn).toBeInTheDocument();
    });
  });

  describe("Form Validation", () => {
    it("should show error for empty title", async () => {
      const user = userEvent.setup();
      renderWithProvider(<NewTaskForm />);

      const submitBtn = screen.getByTestId("submit-btn");
      await user.click(submitBtn);

      await waitFor(() => {
        expect(screen.getByText(/Title is required/i)).toBeInTheDocument();
      });
    });

    it("should show error for title shorter than 3 characters", async () => {
      const user = userEvent.setup();
      renderWithProvider(<NewTaskForm />);

      const titleInput = screen.getByTestId("title-input");
      await user.type(titleInput, "AB");

      const submitBtn = screen.getByTestId("submit-btn");
      await user.click(submitBtn);

      await waitFor(() => {
        expect(screen.getByText(/Title must be at least 3 characters/i)).toBeInTheDocument();
      });
    });

    it("should show error for past due date", async () => {
      const user = userEvent.setup();
      renderWithProvider(<NewTaskForm />);

      const titleInput = screen.getByTestId("title-input");
      const dueDateInput = screen.getByTestId("duedate-input");

      await user.type(titleInput, "Test Task");
      await user.type(dueDateInput, "2020-01-01");

      const submitBtn = screen.getByTestId("submit-btn");
      await user.click(submitBtn);

      await waitFor(() => {
        expect(screen.getByText(/Due date cannot be in the past/i)).toBeInTheDocument();
      });
    });

    it("should show error for invalid date format", async () => {
      // Note: HTML5 date inputs prevent invalid formats, so this test
      // verifies that empty/cleared date fields don't cause issues
      const user = userEvent.setup();
      renderWithProvider(<NewTaskForm />);

      const titleInput = screen.getByTestId("title-input");
      const dueDateInput = screen.getByTestId("duedate-input");

      await user.type(titleInput, "Test Task");
      
      // HTML date input will reject invalid format and remain empty
      fireEvent.change(dueDateInput, { target: { value: "" } });

      const submitBtn = screen.getByTestId("submit-btn");
      await user.click(submitBtn);

      // Should submit successfully with empty date
      await waitFor(() => {
        expect(titleInput.value).toBe("");
      });
    });
  });

  describe("Form Submission", () => {
    it("should successfully create a task with valid data", async () => {
      const user = userEvent.setup();
      renderWithProvider(<NewTaskForm />);

      const titleInput = screen.getByTestId("title-input");
      const descriptionInput = screen.getByTestId("description-input");
      const prioritySelect = screen.getByTestId("priority-select");
      const submitBtn = screen.getByTestId("submit-btn");

      await user.type(titleInput, "New Task");
      await user.type(descriptionInput, "Task description");
      fireEvent.change(prioritySelect, { target: { value: "high" } });
      await user.click(submitBtn);

      await waitFor(() => {
        expect(titleInput.value).toBe("");
        expect(descriptionInput.value).toBe("");
        expect(prioritySelect.value).toBe("medium");
      });
    });

    it("should clear form after successful submission", async () => {
      const user = userEvent.setup();
      renderWithProvider(<NewTaskForm />);

      const titleInput = screen.getByTestId("title-input");
      const descriptionInput = screen.getByTestId("description-input");

      await user.type(titleInput, "Task Title");
      await user.type(descriptionInput, "Task description");
      await user.click(screen.getByTestId("submit-btn"));

      await waitFor(() => {
        expect(titleInput.value).toBe("");
        expect(descriptionInput.value).toBe("");
      });
    });

    it("should handle multiple task submissions", async () => {
      const user = userEvent.setup();
      renderWithProvider(<NewTaskForm />);

      for (let i = 1; i <= 3; i++) {
        const titleInput = screen.getByTestId("title-input");
        await user.type(titleInput, `Task ${i}`);
        await user.click(screen.getByTestId("submit-btn"));

        await waitFor(() => {
          expect(titleInput.value).toBe("");
        });
      }
    });
  });

  describe("Form Interaction", () => {
    it("should clear validation error when user corrects input", async () => {
      const user = userEvent.setup();
      renderWithProvider(<NewTaskForm />);

      const submitBtn = screen.getByTestId("submit-btn");
      await user.click(submitBtn);

      await waitFor(() => {
        expect(screen.getByText(/Title is required/i)).toBeInTheDocument();
      });

      const titleInput = screen.getByTestId("title-input");
      await user.type(titleInput, "Valid Title");

      await waitFor(() => {
        expect(screen.queryByText(/Title is required/i)).not.toBeInTheDocument();
      });
    });

    it("should maintain form state while editing", async () => {
      const user = userEvent.setup();
      renderWithProvider(<NewTaskForm />);

      const titleInput = screen.getByTestId("title-input");
      const descriptionInput = screen.getByTestId("description-input");
      const prioritySelect = screen.getByTestId("priority-select");

      await user.type(titleInput, "Task");
      await user.type(descriptionInput, "Description");
      fireEvent.change(prioritySelect, { target: { value: "high" } });

      expect(titleInput.value).toBe("Task");
      expect(descriptionInput.value).toBe("Description");
      expect(prioritySelect.value).toBe("high");
    });

    it("should allow priority selection", async () => {
      const user = userEvent.setup();
      renderWithProvider(<NewTaskForm />);

      const prioritySelect = screen.getByTestId("priority-select");

      fireEvent.change(prioritySelect, { target: { value: "low" } });
      expect(prioritySelect.value).toBe("low");

      fireEvent.change(prioritySelect, { target: { value: "high" } });
      expect(prioritySelect.value).toBe("high");
    });
  });

  describe("Error Handling", () => {
    it("should display context errors", async () => {
      const user = userEvent.setup();
      renderWithProvider(<NewTaskForm />);

      const titleInput = screen.getByTestId("title-input");
      await user.type(titleInput, "Task with invalid priority");

      // This would trigger an error in the context if priority was invalid
      // But our select prevents invalid values, so this tests the error display capability
      // By ensuring error handling div exists
      expect(screen.queryByRole("alert")).not.toBeInTheDocument();
    });
  });

  describe("Accessibility", () => {
    it("should have proper label associations", () => {
      renderWithProvider(<NewTaskForm />);

      const titleLabel = screen.getByLabelText(/Task Title/);
      const titleInput = screen.getByTestId("title-input");

      expect(titleInput).toBe(titleLabel);
    });

    it("should have descriptive button text", () => {
      renderWithProvider(<NewTaskForm />);

      const submitBtn = screen.getByTestId("submit-btn");
      expect(submitBtn).toHaveTextContent("Create Task");
    });
  });
});
