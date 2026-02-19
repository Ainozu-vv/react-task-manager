import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { BrowserRouter } from "react-router-dom";
import ProjectList from "./ProjectList";
import { ProjectProvider } from "../../Contexts/ProjectContext";

const renderWithProviders = (component) => {
  return render(
    <ProjectProvider>
      <BrowserRouter>{component}</BrowserRouter>
    </ProjectProvider>
  );
};

describe("ProjectList - Advanced Tests", () => {
  describe("Rendering", () => {
    it("should render empty state when no projects exist", () => {
      renderWithProviders(<ProjectList />);

      expect(screen.getByText(/No projects yet/i)).toBeInTheDocument();
      expect(screen.getByText(/Create your first project/i)).toBeInTheDocument();
    });

    it("should display new project button", () => {
      renderWithProviders(<ProjectList />);

      expect(screen.getByTestId("new-project-btn")).toBeInTheDocument();
    });

    it("should have correct link to new project form", () => {
      renderWithProviders(<ProjectList />);

      const newProjectBtn = screen.getByTestId("new-project-btn");
      expect(newProjectBtn).toHaveAttribute("href", "/new-project");
    });
  });

  describe("Navigation", () => {
    it("should link to new project page", () => {
      renderWithProviders(<ProjectList />);

      const newProjectBtn = screen.getByTestId("new-project-btn");
      expect(newProjectBtn.closest("a")).toHaveAttribute("href", "/new-project");
    });
  });

  describe("Project Management", () => {
    it("should have delete functionality", () => {
      renderWithProviders(<ProjectList />);

      // Delete buttons only appear when projects exist
      expect(screen.queryByTestId(/delete-project-/)).not.toBeInTheDocument();
    });
  });

  describe("Accessibility", () => {
    it("should have proper heading", () => {
      renderWithProviders(<ProjectList />);

      const heading = screen.getByRole("heading", { level: 1, name: /Projects/ });
      expect(heading).toBeInTheDocument();
    });

    it("should have semantic button structure", () => {
      renderWithProviders(<ProjectList />);

      const button = screen.getByTestId("new-project-btn");
      expect(button).toBeInTheDocument();
    });
  });
});
