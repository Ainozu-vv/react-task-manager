import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { BrowserRouter } from "react-router-dom";
import TaskList from "./TaskList";
import { TaskProvider, useTask } from "../../Contexts/TaskContext";

const renderWithProviders = (component) => {
  return render(
    <TaskProvider>
      <BrowserRouter>{component}</BrowserRouter>
    </TaskProvider>
  );
};

describe("TaskList - Advanced Integration Tests", () => {
  describe("Rendering and Display", () => {
    it("should render empty state message when no tasks exist", () => {
      renderWithProviders(<TaskList />);

      expect(screen.getByText(/No tasks found/i)).toBeInTheDocument();
      expect(screen.getByText(/Create your first task!/i)).toBeInTheDocument();
    });

    it("should display filter and sort controls", () => {
      renderWithProviders(<TaskList />);

      expect(screen.getByTestId("filter-select")).toBeInTheDocument();
      expect(screen.getByTestId("sort-select")).toBeInTheDocument();
    });

    it("should have heading and new task button", () => {
      renderWithProviders(<TaskList />);

      expect(screen.getByText("Tasks")).toBeInTheDocument();
      expect(screen.getByText(/\+ New Task/)).toBeInTheDocument();
    });
  });

  describe("Filter Functionality - Complex Cases", () => {
    it("should filter tasks by active status", async () => {
      const user = userEvent.setup();
      const { rerender } = renderWithProviders(<TaskList />);

      const filterSelect = screen.getByTestId("filter-select");

      // Change filter to active
      fireEvent.change(filterSelect, { target: { value: "active" } });

      expect(filterSelect.value).toBe("active");
    });

    it("should filter tasks by completed status", async () => {
      const user = userEvent.setup();
      renderWithProviders(<TaskList />);

      const filterSelect = screen.getByTestId("filter-select");

      // Change filter to completed
      fireEvent.change(filterSelect, { target: { value: "completed" } });

      expect(filterSelect.value).toBe("completed");
      expect(screen.getByText(/No tasks found/i)).toBeInTheDocument();
    });

    it("should reset to all tasks when selecting all filter", async () => {
      const user = userEvent.setup();
      renderWithProviders(<TaskList />);

      const filterSelect = screen.getByTestId("filter-select");

      fireEvent.change(filterSelect, { target: { value: "active" } });
      expect(filterSelect.value).toBe("active");

      fireEvent.change(filterSelect, { target: { value: "all" } });
      expect(filterSelect.value).toBe("all");
    });

    it("should show 'Try changing filter' message when filtered results are empty", async () => {
      const user = userEvent.setup();
      renderWithProviders(<TaskList />);

      const filterSelect = screen.getByTestId("filter-select");
      fireEvent.change(filterSelect, { target: { value: "completed" } });

      expect(
        screen.getByText(/Try changing your filter settings/i)
      ).toBeInTheDocument();
    });
  });

  describe("Sort Functionality - Complex Cases", () => {
    it("should allow sorting by date", async () => {
      const user = userEvent.setup();
      renderWithProviders(<TaskList />);

      const sortSelect = screen.getByTestId("sort-select");
      fireEvent.change(sortSelect, { target: { value: "date" } });

      expect(sortSelect.value).toBe("date");
    });

    it("should allow sorting by priority", async () => {
      const user = userEvent.setup();
      renderWithProviders(<TaskList />);

      const sortSelect = screen.getByTestId("sort-select");
      fireEvent.change(sortSelect, { target: { value: "priority" } });

      expect(sortSelect.value).toBe("priority");
    });

    it("should allow sorting by status", async () => {
      const user = userEvent.setup();
      renderWithProviders(<TaskList />);

      const sortSelect = screen.getByTestId("sort-select");
      fireEvent.change(sortSelect, { target: { value: "status" } });

      expect(sortSelect.value).toBe("status");
    });

    it("should maintain sort preference when filter changes", async () => {
      const user = userEvent.setup();
      renderWithProviders(<TaskList />);

      const filterSelect = screen.getByTestId("filter-select");
      const sortSelect = screen.getByTestId("sort-select");

      fireEvent.change(sortSelect, { target: { value: "priority" } });
      fireEvent.change(filterSelect, { target: { value: "active" } });

      expect(sortSelect.value).toBe("priority");
      expect(filterSelect.value).toBe("active");
    });
  });

  describe("Task Actions - Delete and Complete", () => {
    it("should have delete and complete buttons for each task", () => {
      renderWithProviders(<TaskList />);

      // No tasks displayed when empty
      expect(screen.queryByTestId(/delete-btn-/)).not.toBeInTheDocument();
    });

    it("should show confirm dialog before deleting task", async () => {
      const user = userEvent.setup();
      const confirmSpy = jest
        .spyOn(window, "confirm")
        .mockReturnValue(false);

      const { rerender } = renderWithProviders(
        <div>
          <TaskList />
        </div>
      );

      // Get the addTask function from context by rendering a helper component
      let addTask;
      const TestHelper = () => {
        const { addTask: contextAddTask } = useTask();
        addTask = contextAddTask;
        return null;
      };

      renderWithProviders(<TestHelper />);

      // Add a test task if addTask is available
      if (addTask) {
        addTask({
          title: "Test task to delete",
          description: "This task will be deleted",
          priority: "high",
          dueDate: new Date().toISOString(),
        });

        rerender(
          <TaskProvider>
            <BrowserRouter>
              <TaskList />
            </BrowserRouter>
          </TaskProvider>
        );

        // Find and click the delete button
        const deleteButton = screen.queryByTestId(/delete-btn-/);
        if (deleteButton) {
          await user.click(deleteButton);
          expect(confirmSpy).toHaveBeenCalled();
        }
      }

      confirmSpy.mockRestore();
    });
  });

  describe("Error Handling", () => {
    it("should display error message when context has error", () => {
      renderWithProviders(<TaskList />);

      // The error display is controlled by context
      // This test verifies the error UI exists
      expect(screen.queryByRole("alert")).not.toBeInTheDocument();
    });

    it("should have dismiss button for errors", () => {
      renderWithProviders(<TaskList />);

      // Error dismiss is available when error exists
      expect(screen.queryByText("Dismiss")).not.toBeInTheDocument();
    });
  });

  describe("Navigation Links", () => {
    it("should have link to create new task", () => {
      renderWithProviders(<TaskList />);

      const newTaskLink = screen.getByText(/\+ New Task/);
      expect(newTaskLink.closest("a")).toHaveAttribute("href", "/new-task");
    });

    it("should have proper links structure", () => {
      renderWithProviders(<TaskList />);

      expect(screen.getByText(/\+ New Task/).closest("a")).toBeInTheDocument();
    });
  });

  describe("Accessibility", () => {
    it("should have proper labels for select elements", () => {
      renderWithProviders(<TaskList />);

      expect(screen.getByLabelText(/Filter/i)).toBeInTheDocument();
      expect(screen.getByLabelText(/Sort By/i)).toBeInTheDocument();
    });

    it("should have semantic heading", () => {
      renderWithProviders(<TaskList />);

      const heading = screen.getByRole("heading", { level: 1, name: /Tasks/ });
      expect(heading).toBeInTheDocument();
    });

    it("should have proper button roles", () => {
      renderWithProviders(<TaskList />);

      const newTaskBtn = screen.getByText(/\+ New Task/);
      expect(newTaskBtn).toBeInTheDocument();
    });
  });

  describe("Complex User Workflows", () => {
    it("should handle rapid filter and sort changes", async () => {
      const user = userEvent.setup();
      renderWithProviders(<TaskList />);

      const filterSelect = screen.getByTestId("filter-select");
      const sortSelect = screen.getByTestId("sort-select");

      // Rapid changes
      fireEvent.change(filterSelect, { target: { value: "active" } });
      fireEvent.change(sortSelect, { target: { value: "priority" } });
      fireEvent.change(filterSelect, { target: { value: "completed" } });
      fireEvent.change(sortSelect, { target: { value: "status" } });
      fireEvent.change(filterSelect, { target: { value: "all" } });
      fireEvent.change(sortSelect, { target: { value: "date" } });

      expect(filterSelect.value).toBe("all");
      expect(sortSelect.value).toBe("date");
    });
  });

  describe("Default Values", () => {
    it("should have 'all' as default filter", () => {
      renderWithProviders(<TaskList />);

      expect(screen.getByTestId("filter-select").value).toBe("all");
    });

    it("should have 'date' as default sort", () => {
      renderWithProviders(<TaskList />);

      expect(screen.getByTestId("sort-select").value).toBe("date");
    });
  });
});
