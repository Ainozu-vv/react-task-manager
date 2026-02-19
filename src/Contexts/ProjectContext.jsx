import React, { createContext, useContext, useState, useCallback } from "react";

const ProjectContext = createContext();

export const useProject = () => {
  const context = useContext(ProjectContext);
  if (!context) {
    throw new Error("useProject must be used within a ProjectProvider");
  }
  return context;
};

let projectIdCounter = Date.now();

export const ProjectProvider = ({ children }) => {
  const [projects, setProjects] = useState([]);
  const [error, setError] = useState(null);

  const validateProject = useCallback((project) => {
    if (!project.name || typeof project.name !== "string" || !project.name.trim()) {
      throw new Error("Project name is required");
    }
    if (project.name.trim().length < 3) {
      throw new Error("Project name must be at least 3 characters long");
    }
    return true;
  }, []);

  const addProject = useCallback((project) => {
    try {
      validateProject(project);
      const newProject = {
        id: ++projectIdCounter,
        ...project,
        createdAt: new Date().toISOString(),
        taskIds: [],
      };

      setProjects((prevProjects) => [...prevProjects, newProject]);
      setError(null);
      return newProject;
    } catch (err) {
      setError(err.message);
      throw err;
    }
  }, [validateProject]);

  const updateProject = useCallback((id, updates) => {
    try {
      validateProject({ ...projects.find((p) => p.id === id), ...updates });

      setProjects((prevProjects) =>
        prevProjects.map((project) =>
          project.id === id ? { ...project, ...updates } : project
        )
      );
      setError(null);
    } catch (err) {
      setError(err.message);
      throw err;
    }
  }, [projects, validateProject]);

  const deleteProject = useCallback((id) => {
    setProjects((prevProjects) =>
      prevProjects.filter((project) => project.id !== id)
    );
    setError(null);
  }, []);

  const addTaskToProject = useCallback((projectId, taskId) => {
    setProjects((prevProjects) =>
      prevProjects.map((project) =>
        project.id === projectId
          ? {
              ...project,
              taskIds: [...new Set([...project.taskIds, taskId])],
            }
          : project
      )
    );
  }, []);

  const removeTaskFromProject = useCallback((projectId, taskId) => {
    setProjects((prevProjects) =>
      prevProjects.map((project) =>
        project.id === projectId
          ? {
              ...project,
              taskIds: project.taskIds.filter((id) => id !== taskId),
            }
          : project
      )
    );
  }, []);

  const clearError = useCallback(() => {
    setError(null);
  }, []);

  const value = {
    projects,
    error,
    addProject,
    updateProject,
    deleteProject,
    addTaskToProject,
    removeTaskFromProject,
    clearError,
  };

  return (
    <ProjectContext.Provider value={value}>{children}</ProjectContext.Provider>
  );
};
