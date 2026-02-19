import { render, screen } from "@testing-library/react";
import { BrowserRouter } from "react-router-dom";
import NavBar from "./NavBar";
import { TaskProvider } from "../Contexts/TaskContext";
import { ProjectProvider } from "../Contexts/ProjectContext";

const renderWithProviders = (component) => {
  return render(
    <TaskProvider>
      <ProjectProvider>
        <BrowserRouter>{component}</BrowserRouter>
      </ProjectProvider>
    </TaskProvider>
  );
};

describe("NavBar Component", () => {
  it("should render navigation links", () => {
    renderWithProviders(<NavBar />);

    expect(screen.getByText(/Task Manager/i)).toBeInTheDocument();
    expect(screen.getByText(/Tasks/i)).toBeInTheDocument();
    expect(screen.getByText(/Projects/i)).toBeInTheDocument();
  });

  it("should display task count starting at 0", () => {
    renderWithProviders(<NavBar />);

    expect(screen.getByText(/Tasks \(0\)/)).toBeInTheDocument();
    expect(screen.getByText(/Projects \(0\)/)).toBeInTheDocument();
  });

  it("should have a 'New Task' button", () => {
    renderWithProviders(<NavBar />);

    const newTaskBtn = screen.getByText(/\+ New Task/);
    expect(newTaskBtn).toBeInTheDocument();
    expect(newTaskBtn.closest("a")).toHaveAttribute("href", "/new-task");
  });

  it("should have proper links pointing to correct routes", () => {
    renderWithProviders(<NavBar />);

    expect(screen.getByText("📋 Task Manager").closest("a")).toHaveAttribute(
      "href",
      "/"
    );
    expect(screen.getByText(/Tasks/i).closest("a")).toHaveAttribute(
      "href",
      "/tasks"
    );
    expect(screen.getByText(/Projects/i).closest("a")).toHaveAttribute(
      "href",
      "/projects"
    );
  });
});
