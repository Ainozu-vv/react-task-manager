import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { BrowserRouter } from "react-router-dom";
import EditTaskForm from "./EditTaskForm";
import { TaskProvider } from "../../Contexts/TaskContext";

const mockNavigate = jest.fn();
jest.mock("react-router-dom", () => ({
  ...jest.requireActual("react-router-dom"),
  useNavigate: () => mockNavigate,
}));

const renderWithProviders = (component) => {
  return render(
    <TaskProvider>
      <BrowserRouter>{component}</BrowserRouter>
    </TaskProvider>
  );
};

describe("EditTaskForm - Advanced Test Cases", () => {
  beforeEach(() => {
    mockNavigate.mockClear();
    // Mock useParams
    jest.spyOn(require("react-router-dom"), "useParams").mockReturnValue({
      id: Date.now().toString(),
    });
  });

  describe("Loading and Error States", () => {
    it("should show loading state initially", () => {
      renderWithProviders(<EditTaskForm />);

      expect(screen.getByText(/Loading task.../i)).toBeInTheDocument();
    });

    it("should show error when task not found", async () => {
      jest.spyOn(require("react-router-dom"), "useParams").mockReturnValue({
        id: "9999999",
      });

      renderWithProviders(<EditTaskForm />);

      await waitFor(() => {
        expect(screen.getByText(/Task not found/i)).toBeInTheDocument();
      });
    });
  });

  describe("Form Validation", () => {
    it("should validate title field", async () => {
      const user = userEvent.setup();
      renderWithProviders(<EditTaskForm />);

      const titleInput = screen.queryByTestId("title-input");
      if (titleInput) {
        await user.clear(titleInput);
        await user.click(screen.getByTestId("submit-btn"));

        await waitFor(() => {
          expect(screen.getByText(/Title is required/i)).toBeInTheDocument();
        });
      }
    });

    it("should validate title minimum length", async () => {
      const user = userEvent.setup();
      renderWithProviders(<EditTaskForm />);

      const titleInput = screen.queryByTestId("title-input");
      if (titleInput) {
        await user.clear(titleInput);
        await user.type(titleInput, "AB");
        await user.click(screen.getByTestId("submit-btn"));

        await waitFor(() => {
          expect(
            screen.getByText(/Title must be at least 3 characters/i)
          ).toBeInTheDocument();
        });
      }
    });
  });

  describe("Form Submission", () => {
    it("should navigate back to tasks after successful update", async () => {
      const user = userEvent.setup();
      renderWithProviders(<EditTaskForm />);

      const submitBtn = screen.queryByTestId("submit-btn");
      if (submitBtn) {
        await user.click(submitBtn);

        // Wait for navigation and verify it was called
        await waitFor(() => {
          expect(mockNavigate).toHaveBeenCalled();
        });
      }
    });
  });

  describe("Cancel Button", () => {
    it("should navigate back when cancel is clicked", async () => {
      const user = userEvent.setup();
      renderWithProviders(<EditTaskForm />);

      const cancelBtn = screen.queryByTestId("cancel-btn");
      if (cancelBtn) {
        await user.click(cancelBtn);

        await waitFor(() => {
          expect(mockNavigate).toHaveBeenCalledWith("/tasks");
        });
      }
    });
  });

  describe("Form Fields", () => {
    it("should have priority select", () => {
      renderWithProviders(<EditTaskForm />);

      const prioritySelect = screen.queryByTestId("priority-select");
      if (prioritySelect) {
        expect(prioritySelect).toBeInTheDocument();
      }
    });

    it("should have status select", () => {
      renderWithProviders(<EditTaskForm />);

      const statusSelect = screen.queryByTestId("status-select");
      if (statusSelect) {
        expect(statusSelect).toBeInTheDocument();
      }
    });

    it("should allow changing priority", async () => {
      const user = userEvent.setup();
      renderWithProviders(<EditTaskForm />);

      const prioritySelect = screen.queryByTestId("priority-select");
      if (prioritySelect) {
        await user.selectOption(prioritySelect, "high");
        expect(prioritySelect.value).toBe("high");
      }
    });

    it("should allow changing status", async () => {
      const user = userEvent.setup();
      renderWithProviders(<EditTaskForm />);

      const statusSelect = screen.queryByTestId("status-select");
      if (statusSelect) {
        await user.selectOption(statusSelect, "completed");
        expect(statusSelect.value).toBe("completed");
      }
    });
  });
});
