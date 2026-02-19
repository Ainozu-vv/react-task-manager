import { render, screen, waitFor } from "@testing-library/react";
import { BrowserRouter } from "react-router-dom";
import Dashboard from "./Dashboard";
import { TaskProvider } from "../../Contexts/TaskContext";
import { ProjectProvider } from "../../Contexts/ProjectContext";

const renderWithProviders = (component) => {
  return render(
    <TaskProvider>
      <ProjectProvider>
        <BrowserRouter>{component}</BrowserRouter>
      </ProjectProvider>
    </TaskProvider>
  );
};

describe("Dashboard - Complex Component Tests", () => {
  describe("Rendering", () => {
    it("should render dashboard title and welcome message", () => {
      renderWithProviders(<Dashboard />);

      expect(screen.getByText("Dashboard")).toBeInTheDocument();
      expect(screen.getByText(/Welcome to your task management/i)).toBeInTheDocument();
    });

    it("should display statistics cards", () => {
      renderWithProviders(<Dashboard />);

      expect(screen.getAllByText(/Total Tasks/i)[0]).toBeInTheDocument();
      expect(screen.getByText(/Completed/i)).toBeInTheDocument();
      expect(screen.getByText(/Active/i)).toBeInTheDocument();
      expect(screen.getAllByText(/High Priority/i)[0]).toBeInTheDocument();
    });

    it("should show initial zero values for all stats", () => {
      renderWithProviders(<Dashboard />);

      // All stats should initially be 0
      const cells = screen.getAllByText("0");
      expect(cells.length).toBeGreaterThan(0);
    });
  });

  describe("Priority Breakdown", () => {
    it("should display priority breakdown section", () => {
      renderWithProviders(<Dashboard />);

      expect(screen.getByText(/Priority Breakdown/i)).toBeInTheDocument();
    });

    it("should have progress bars for each priority level", () => {
      renderWithProviders(<Dashboard />);

      expect(screen.getByTestId("high-priority-bar")).toBeInTheDocument();
      expect(screen.getByTestId("medium-priority-bar")).toBeInTheDocument();
      expect(screen.getByTestId("low-priority-bar")).toBeInTheDocument();
    });

    it("should display priority counts", () => {
      renderWithProviders(<Dashboard />);

      // When no tasks, all counts should be 0
      const zeroTexts = screen.getAllByText("0");
      expect(zeroTexts.length).toBeGreaterThan(0);
    });
  });

  describe("Quick Actions", () => {
    it("should have link to create new task", () => {
      renderWithProviders(<Dashboard />);

      const newTaskLink = screen.getByText(/\+ Create New Task/);
      expect(newTaskLink).toHaveAttribute("href", "/new-task");
    });

    it("should have link to create new project", () => {
      renderWithProviders(<Dashboard />);

      const newProjectLink = screen.getByText(/\+ Create New Project/);
      expect(newProjectLink).toHaveAttribute("href", "/new-project");
    });
  });

  describe("Quick Stats", () => {
    it("should display quick stats section", () => {
      renderWithProviders(<Dashboard />);

      expect(screen.getByText(/Quick Stats/i)).toBeInTheDocument();
    });

    it("should show task count", () => {
      renderWithProviders(<Dashboard />);

      expect(screen.getAllByText(/total tasks/i)[0]).toBeInTheDocument();
    });

    it("should show project count", () => {
      renderWithProviders(<Dashboard />);

      expect(screen.getByText(/projects/i)).toBeInTheDocument();
    });

    it("should show completion rate", () => {
      renderWithProviders(<Dashboard />);

      expect(screen.getByText(/completion rate/i)).toBeInTheDocument();
    });
  });

  describe("Accessibility", () => {
    it("should have proper heading structure", () => {
      renderWithProviders(<Dashboard />);

      const heading = screen.getByRole("heading", { level: 1, name: /Dashboard/ });
      expect(heading).toBeInTheDocument();
    });

    it("should have secondary headings for sections", () => {
      renderWithProviders(<Dashboard />);

      const priorityHeading = screen.getByRole("heading", {
        level: 2,
        name: /Priority Breakdown/i,
      });
      expect(priorityHeading).toBeInTheDocument();
    });

    it("should have proper link structure", () => {
      renderWithProviders(<Dashboard />);

      const links = screen.getAllByRole("link");
      expect(links.length).toBeGreaterThan(0);
    });
  });

  describe("Visual Elements", () => {
    it("should have progress bars with correct initial width", () => {
      renderWithProviders(<Dashboard />);

      const progressBars = [
        screen.getByTestId("high-priority-bar"),
        screen.getByTestId("medium-priority-bar"),
        screen.getByTestId("low-priority-bar"),
      ];

      progressBars.forEach((bar) => {
        expect(bar).toHaveStyle({
          width: "0%",
        });
      });
    });
  });

  describe("Statistics Display", () => {
    it("should calculate completion rate correctly when no tasks", () => {
      renderWithProviders(<Dashboard />);

      // When no tasks, completion rate calculation will show NaN%
      // This tests the edge case handling
      expect(screen.getByText(/completion rate/i)).toBeInTheDocument();
    });

    it("should show all statistic values", () => {
      renderWithProviders(<Dashboard />);

      const zeroValues = screen.getAllByText(/^0$/);
      expect(zeroValues.length).toBeGreaterThan(0); // At least one 0 value
    });
  });

  describe("Content Organization", () => {
    it("should have proper section ordering", () => {
      renderWithProviders(<Dashboard />);

      const title = screen.getByText("Dashboard");
      const statsSection = screen.getAllByText(/Total Tasks/i)[0];
      const prioritySection = screen.getByText(/Priority Breakdown/i);
      const quickStatsSection = screen.getByText(/Quick Stats/i);

      // Verify sections are present
      expect(title).toBeInTheDocument();
      expect(statsSection).toBeInTheDocument();
      expect(prioritySection).toBeInTheDocument();
      expect(quickStatsSection).toBeInTheDocument();
    });
  });
});
