import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { BrowserRouter } from "react-router-dom";
import NewProjectForm from "./NewProjectForm";
import { ProjectProvider } from "../../Contexts/ProjectContext";

const mockNavigate = jest.fn();
jest.mock("react-router-dom", () => ({
  ...jest.requireActual("react-router-dom"),
  useNavigate: () => mockNavigate,
}));

const renderWithProviders = (component) => {
  return render(
    <ProjectProvider>
      <BrowserRouter>{component}</BrowserRouter>
    </ProjectProvider>
  );
};

describe("NewProjectForm - Advanced Form Tests", () => {
  beforeEach(() => {
    mockNavigate.mockClear();
  });

  describe("Form Validation", () => {
    it("should show error for empty project name", async () => {
      const user = userEvent.setup();
      renderWithProviders(<NewProjectForm />);

      const submitBtn = screen.getByTestId("submit-btn");
      await user.click(submitBtn);

      await waitFor(() => {
        expect(screen.getByText(/Project name is required/i)).toBeInTheDocument();
      });
    });

    it("should show error for short project name", async () => {
      const user = userEvent.setup();
      renderWithProviders(<NewProjectForm />);

      const nameInput = screen.getByTestId("name-input");
      await user.type(nameInput, "AB");
      await user.click(screen.getByTestId("submit-btn"));

      await waitFor(() => {
        expect(
          screen.getByText(/Project name must be at least 3 characters/i)
        ).toBeInTheDocument();
      });
    });

    it("should validate with minimum 3 characters", async () => {
      const user = userEvent.setup();
      renderWithProviders(<NewProjectForm />);

      const nameInput = screen.getByTestId("name-input");
      const descriptionInput = screen.getByTestId("description-input");

      await user.type(nameInput, "ABC");
      await user.type(descriptionInput, "Test description");
      await user.click(screen.getByTestId("submit-btn"));

      await waitFor(() => {
        expect(screen.queryByText(/Project name must be/i)).not.toBeInTheDocument();
      });
    });
  });

  describe("Form Submission", () => {
    it("should successfully create a project with valid data", async () => {
      const user = userEvent.setup();
      renderWithProviders(<NewProjectForm />);

      const nameInput = screen.getByTestId("name-input");
      const descriptionInput = screen.getByTestId("description-input");

      await user.type(nameInput, "New Project");
      await user.type(descriptionInput, "Project description");
      await user.click(screen.getByTestId("submit-btn"));

      await waitFor(() => {
        expect(mockNavigate).toHaveBeenCalledWith("/projects");
      });
    });

    it("should clear form after submission", async () => {
      const user = userEvent.setup();
      renderWithProviders(<NewProjectForm />);

      const nameInput = screen.getByTestId("name-input");
      const descriptionInput = screen.getByTestId("description-input");

      await user.type(nameInput, "Project");
      await user.type(descriptionInput, "Description");

      await user.click(screen.getByTestId("submit-btn"));

      await waitFor(() => {
        expect(nameInput.value).toBe("");
        expect(descriptionInput.value).toBe("");
      });
    });
  });

  describe("Cancel Button", () => {
    it("should navigate back when cancel is clicked", async () => {
      const user = userEvent.setup();
      renderWithProviders(<NewProjectForm />);

      const cancelBtn = screen.getByTestId("cancel-btn");
      await user.click(cancelBtn);

      expect(mockNavigate).toHaveBeenCalledWith("/projects");
    });
  });

  describe("Form Interaction", () => {
    it("should clear validation error when user corrects input", async () => {
      const user = userEvent.setup();
      renderWithProviders(<NewProjectForm />);

      const submitBtn = screen.getByTestId("submit-btn");
      await user.click(submitBtn);

      await waitFor(() => {
        expect(screen.getByText(/Project name is required/i)).toBeInTheDocument();
      });

      const nameInput = screen.getByTestId("name-input");
      await user.type(nameInput, "Valid Project");

      await waitFor(() => {
        expect(
          screen.queryByText(/Project name is required/i)
        ).not.toBeInTheDocument();
      });
    });
  });

  describe("Accessibility", () => {
    it("should have proper labels", () => {
      renderWithProviders(<NewProjectForm />);

      const nameLabel = screen.getByLabelText(/Project Name/i);
      const descriptionLabel = screen.getByLabelText(/Description/i);

      expect(nameLabel).toBeInTheDocument();
      expect(descriptionLabel).toBeInTheDocument();
    });
  });
});
