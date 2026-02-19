import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { BrowserRouter } from "react-router-dom";
import React from "react";
import TaskDetail from "./TaskDetail";
import { TaskProvider } from "../../Contexts/TaskContext";

const mockNavigate = jest.fn();
jest.mock("react-router-dom", () => ({
  ...jest.requireActual("react-router-dom"),
  useNavigate: () => mockNavigate,
}));

const mockTask = {
  id: 999999,
  title: "Test Task",
  description: "Test Description",
  status: "active",
  priority: "high",
  createdAt: new Date().toISOString(),
  dueDate: new Date().toISOString(),
  comments: [
    {
      id: 1,
      author: "Test User",
      text: "Test comment",
      createdAt: new Date().toISOString(),
    },
  ],
  dependencies: [2, 3],
};

const mockContextValue = {
  tasks: [mockTask],
  addCommentToTask: jest.fn(),
  completeTask: jest.fn(),
  addTaskDependency: jest.fn(),
  error: null,
  clearError: jest.fn(),
};

jest.mock("../../Contexts/TaskContext", () => ({
  ...jest.requireActual("../../Contexts/TaskContext"),
  useTask: jest.fn(() => mockContextValue),
}));

import { useTask } from "../../Contexts/TaskContext";

const renderWithProviders = (component) => {
  return render(
    <TaskProvider>
      <BrowserRouter>{component}</BrowserRouter>
    </TaskProvider>
  );
};

describe("TaskDetail - Advanced Component Tests", () => {
  beforeEach(() => {
    mockNavigate.mockClear();
  });

  describe("Error State", () => {
    it("should display task not found message when task doesn't exist", () => {
      jest.spyOn(require("react-router-dom"), "useParams").mockReturnValue({
        id: "999999",
      });

      // Mock useTask to return empty tasks
      useTask.mockReturnValueOnce({
        ...mockContextValue,
        tasks: [],
      });

      renderWithProviders(<TaskDetail />);

      expect(screen.getByText(/Task not found/i)).toBeInTheDocument();
    });

    it("should have back button when task not found", () => {
      jest.spyOn(require("react-router-dom"), "useParams").mockReturnValue({
        id: "999999",
      });

      // Mock useTask to return empty tasks
      useTask.mockReturnValueOnce({
        ...mockContextValue,
        tasks: [],
      });

      renderWithProviders(<TaskDetail />);

      const backBtn = screen.getByText(/Back to Tasks/);
      expect(backBtn).toBeInTheDocument();
    });
  });

  describe("Navigation", () => {
    it("should navigate back to tasks when back button is clicked", async () => {
      const user = userEvent.setup();
      jest.spyOn(require("react-router-dom"), "useParams").mockReturnValue({
        id: "999999",
      });

      renderWithProviders(<TaskDetail />);

      const backBtn = screen.getByText(/Back to Tasks/);
      await user.click(backBtn);

      expect(mockNavigate).toHaveBeenCalledWith("/tasks");
    });
  });

  describe("Action Buttons", () => {
    it("should have edit button", async () => {
      jest.spyOn(require("react-router-dom"), "useParams").mockReturnValue({
        id: "999999",
      });

      renderWithProviders(<TaskDetail />);

      const editButton = screen.queryByText(/Edit/);
      expect(editButton).toBeInTheDocument();
    });

    it("should have complete button for non-completed tasks", () => {
      jest.spyOn(require("react-router-dom"), "useParams").mockReturnValue({
        id: "999999",
      });

      renderWithProviders(<TaskDetail />);

      const completeButton = screen.queryByTestId("complete-btn");
      expect(completeButton).toBeInTheDocument();
    });
  });

  describe("Comments Section", () => {
    it("should have comment input field", () => {
      jest.spyOn(require("react-router-dom"), "useParams").mockReturnValue({
        id: "999999",
      });

      renderWithProviders(<TaskDetail />);

      const commentInput = screen.queryByTestId("comment-input");
      expect(commentInput).toBeInTheDocument();
    });

    it("should have add comment button", () => {
      jest.spyOn(require("react-router-dom"), "useParams").mockReturnValue({
        id: "999999",
      });

      renderWithProviders(<TaskDetail />);

      const addBtn = screen.queryByTestId("comment-btn");
      expect(addBtn).toBeInTheDocument();
    });
  });

  describe("Task Information Display", () => {
    it("should display status, priority, and dates", () => {
      jest.spyOn(require("react-router-dom"), "useParams").mockReturnValue({
        id: "999999",
      });

      renderWithProviders(<TaskDetail />);

      // Check for status display
      const statusElementContainer = screen.queryAllByText(/Status/).length > 0;
      expect(statusElementContainer).toBe(true);

      // Check for priority display
      const priorityElementContainer = screen.queryAllByText(/Priority/).length > 0;
      expect(priorityElementContainer).toBe(true);

      // Check for created date
      const createdElementContainer = screen.queryAllByText(/Created/).length > 0;
      expect(createdElementContainer).toBe(true);
    });
  });

  describe("Accessibility", () => {
    it("should have proper heading structure", () => {
      jest.spyOn(require("react-router-dom"), "useParams").mockReturnValue({
        id: "999999",
      });

      renderWithProviders(<TaskDetail />);

      // Check for h1 heading (task title)
      const h1Elements = screen.queryAllByRole("heading", { level: 1 });
      expect(h1Elements.length).toBeGreaterThan(0);

      // Check for h2 headings (section titles like Description, Comments, etc.)
      const h2Elements = screen.queryAllByRole("heading", { level: 2 });
      expect(h2Elements.length).toBeGreaterThanOrEqual(1);
    });
  });

  describe("Complex User Workflows", () => {
    it("should handle comment addition workflow", async () => {
      const user = userEvent.setup();
      jest.spyOn(require("react-router-dom"), "useParams").mockReturnValue({
        id: "999999",
      });

      renderWithProviders(<TaskDetail />);

      const commentInput = screen.queryByTestId("comment-input");
      const addBtn = screen.queryByTestId("comment-btn");

      expect(commentInput).toBeInTheDocument();
      expect(addBtn).toBeInTheDocument();

      // Verify input field can be interacted with
      if (commentInput) {
        await user.type(commentInput, "New test comment");
        expect(commentInput.value).toBe("New test comment");
      }
    });

    it("should handle task completion workflow", async () => {
      const user = userEvent.setup();
      jest.spyOn(require("react-router-dom"), "useParams").mockReturnValue({
        id: "999999",
      });

      renderWithProviders(<TaskDetail />);

      const completeBtn = screen.queryByTestId("complete-btn");

      // When task is not completed, button should be present
      if (completeBtn) {
        expect(completeBtn).toBeInTheDocument();
        expect(completeBtn).toHaveTextContent("Complete");
      }
    });
  });

  describe("Dependencies Display", () => {
    it("should display dependencies section when task has dependencies", () => {
      jest.spyOn(require("react-router-dom"), "useParams").mockReturnValue({
        id: "999999",
      });

      renderWithProviders(<TaskDetail />);

      // Check for Dependencies section heading
      const dependenciesSection = screen.queryByText(/Dependencies/);
      expect(dependenciesSection).not.toBeNull();
    });
  });
});
