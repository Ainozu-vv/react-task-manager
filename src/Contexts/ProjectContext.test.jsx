import React from "react";
import { renderHook } from "@testing-library/react";
import { ProjectProvider, useProject } from "./ProjectContext";
import { act } from "react-dom/test-utils";

describe("ProjectContext - Advanced Integration Tests", () => {
  describe("Context Initialization", () => {
    it("should throw error when useProject is used outside ProjectProvider", () => {
      const consoleSpy = jest
        .spyOn(console, "error")
        .mockImplementation(() => {});

      expect(() => {
        renderHook(() => useProject());
      }).toThrow("useProject must be used within a ProjectProvider");

      consoleSpy.mockRestore();
    });

    it("should provide initial empty state", () => {
      const { result } = renderHook(() => useProject(), {
        wrapper: ProjectProvider,
      });

      expect(result.current.projects).toEqual([]);
      expect(result.current.error).toBeNull();
    });
  });

  describe("Project Creation", () => {
    it("should add a project with valid data", () => {
      const { result } = renderHook(() => useProject(), {
        wrapper: ProjectProvider,
      });

      const projectData = {
        name: "Test Project",
        description: "Project description",
      };

      act(() => {
        result.current.addProject(projectData);
      });

      expect(result.current.projects).toHaveLength(1);
      expect(result.current.projects[0].name).toBe("Test Project");
    });

    it("should throw error for missing name", () => {
      const { result } = renderHook(() => useProject(), {
        wrapper: ProjectProvider,
      });

      expect(() => {
        act(() => {
          result.current.addProject({ description: "No name" });
        });
      }).toThrow("Project name is required");
    });

    it("should throw error for short project name", () => {
      const { result } = renderHook(() => useProject(), {
        wrapper: ProjectProvider,
      });

      expect(() => {
        act(() => {
          result.current.addProject({ name: "AB" });
        });
      }).toThrow("Project name must be at least 3 characters");
    });

    it("should auto-generate ID and timestamp", () => {
      const { result } = renderHook(() => useProject(), {
        wrapper: ProjectProvider,
      });

      act(() => {
        result.current.addProject({ name: "Project" });
      });

      const project = result.current.projects[0];
      expect(project.id).toBeDefined();
      expect(typeof project.id).toBe("number");
      expect(project.createdAt).toBeDefined();
    });

    it("should initialize empty task IDs array", () => {
      const { result } = renderHook(() => useProject(), {
        wrapper: ProjectProvider,
      });

      act(() => {
        result.current.addProject({ name: "Project" });
      });

      expect(result.current.projects[0].taskIds).toEqual([]);
    });
  });

  describe("Project Update", () => {
    it("should update project with valid data", () => {
      const { result } = renderHook(() => useProject(), {
        wrapper: ProjectProvider,
      });

      let projectId;
      act(() => {
        const project = result.current.addProject({ name: "Original" });
        projectId = project.id;
      });

      act(() => {
        result.current.updateProject(projectId, {
          name: "Updated",
          description: "New description",
        });
      });

      const project = result.current.projects.find((p) => p.id === projectId);
      expect(project.name).toBe("Updated");
      expect(project.description).toBe("New description");
    });

    it("should validate on update", () => {
      const { result } = renderHook(() => useProject(), {
        wrapper: ProjectProvider,
      });

      let projectId;
      act(() => {
        const project = result.current.addProject({ name: "Project" });
        projectId = project.id;
      });

      expect(() => {
        act(() => {
          result.current.updateProject(projectId, { name: "XX" });
        });
      }).toThrow("Project name must be at least 3 characters");
    });
  });

  describe("Project Deletion", () => {
    it("should delete a project", () => {
      const { result } = renderHook(() => useProject(), {
        wrapper: ProjectProvider,
      });

      let projectId;
      act(() => {
        const project = result.current.addProject({ name: "Delete me" });
        projectId = project.id;
      });

      expect(result.current.projects).toHaveLength(1);

      act(() => {
        result.current.deleteProject(projectId);
      });

      expect(result.current.projects).toHaveLength(0);
    });
  });

  describe("Task Management in Projects", () => {
    it("should add task to project", () => {
      const { result } = renderHook(() => useProject(), {
        wrapper: ProjectProvider,
      });

      let projectId;
      act(() => {
        const project = result.current.addProject({ name: "Project" });
        projectId = project.id;
      });

      act(() => {
        result.current.addTaskToProject(projectId, 123);
      });

      const project = result.current.projects.find((p) => p.id === projectId);
      expect(project.taskIds).toContain(123);
    });

    it("should prevent duplicate task IDs in project", () => {
      const { result } = renderHook(() => useProject(), {
        wrapper: ProjectProvider,
      });

      let projectId;
      act(() => {
        const project = result.current.addProject({ name: "Project" });
        projectId = project.id;
      });

      act(() => {
        result.current.addTaskToProject(projectId, 123);
        result.current.addTaskToProject(projectId, 123);
      });

      const project = result.current.projects.find((p) => p.id === projectId);
      expect(project.taskIds).toHaveLength(1);
    });

    it("should remove task from project", () => {
      const { result } = renderHook(() => useProject(), {
        wrapper: ProjectProvider,
      });

      let projectId;
      act(() => {
        const project = result.current.addProject({ name: "Project" });
        projectId = project.id;
        result.current.addTaskToProject(projectId, 123);
      });

      act(() => {
        result.current.removeTaskFromProject(projectId, 123);
      });

      const project = result.current.projects.find((p) => p.id === projectId);
      expect(project.taskIds).not.toContain(123);
    });

    it("should handle multiple tasks in project", () => {
      const { result } = renderHook(() => useProject(), {
        wrapper: ProjectProvider,
      });

      let projectId;
      act(() => {
        const project = result.current.addProject({ name: "Project" });
        projectId = project.id;
      });

      act(() => {
        result.current.addTaskToProject(projectId, 1);
        result.current.addTaskToProject(projectId, 2);
        result.current.addTaskToProject(projectId, 3);
      });

      const project = result.current.projects.find((p) => p.id === projectId);
      expect(project.taskIds).toEqual([1, 2, 3]);
    });
  });

  describe("Error Handling", () => {
    it("should clear errors", () => {
      const { result } = renderHook(() => useProject(), {
        wrapper: ProjectProvider,
      });

      act(() => {
        result.current.clearError();
      });

      expect(result.current.error).toBeNull();
    });
  });

  describe("Multiple Projects", () => {
    it("should manage multiple projects independently", () => {
      const { result } = renderHook(() => useProject(), {
        wrapper: ProjectProvider,
      });

      let projectId1, projectId2;
      act(() => {
        const p1 = result.current.addProject({ name: "Project 1" });
        const p2 = result.current.addProject({ name: "Project 2" });
        projectId1 = p1.id;
        projectId2 = p2.id;
      });

      act(() => {
        result.current.addTaskToProject(projectId1, 1);
        result.current.addTaskToProject(projectId2, 2);
      });

      const p1 = result.current.projects.find((p) => p.id === projectId1);
      const p2 = result.current.projects.find((p) => p.id === projectId2);

      expect(p1.taskIds).toContain(1);
      expect(p1.taskIds).not.toContain(2);
      expect(p2.taskIds).toContain(2);
      expect(p2.taskIds).not.toContain(1);
    });

    it("should maintain separate project states", () => {
      const { result } = renderHook(() => useProject(), {
        wrapper: ProjectProvider,
      });

      act(() => {
        result.current.addProject({ name: "Project 1" });
        result.current.addProject({ name: "Project 2" });
        result.current.addProject({ name: "Project 3" });
      });

      expect(result.current.projects).toHaveLength(3);

      const firstProject = result.current.projects[0];
      act(() => {
        result.current.deleteProject(firstProject.id);
      });

      expect(result.current.projects).toHaveLength(2);
      expect(result.current.projects.find((p) => p.id === firstProject.id)).toBeUndefined();
    });
  });

  describe("Edge Cases", () => {
    it("should handle empty project name trimming", () => {
      const { result } = renderHook(() => useProject(), {
        wrapper: ProjectProvider,
      });

      expect(() => {
        act(() => {
          result.current.addProject({ name: "   " });
        });
      }).toThrow("Project name is required");
    });

    it("should handle special characters in project name", () => {
      const { result } = renderHook(() => useProject(), {
        wrapper: ProjectProvider,
      });

      act(() => {
        result.current.addProject({
          name: "Project @#$% & 123",
          description: "Special chars",
        });
      });

      expect(result.current.projects).toHaveLength(1);
      expect(result.current.projects[0].name).toBe("Project @#$% & 123");
    });

    it("should handle long project names", () => {
      const { result } = renderHook(() => useProject(), {
        wrapper: ProjectProvider,
      });

      const longName = "A".repeat(500);
      act(() => {
        result.current.addProject({ name: longName });
      });

      expect(result.current.projects).toHaveLength(1);
      expect(result.current.projects[0].name).toBe(longName);
    });
  });
});
