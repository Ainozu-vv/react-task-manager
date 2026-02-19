import React, { createContext, useContext, useState, useCallback, useEffect } from "react";

const TaskContext = createContext();

export const useTask = () => {
  const context = useContext(TaskContext);
  if (!context) {
    throw new Error("useTask must be used within a TaskProvider");
  }
  return context;
};

const INITIAL_STATE = {
  tasks: [],
  loading: false,
  error: null,
  filter: "all", // all, active, completed
  sort: "date", // date, priority, status
};

let taskIdCounter = Date.now();

export const TaskProvider = ({ children }) => {
  const [state, setState] = useState(INITIAL_STATE);
  const [history, setHistory] = useState([]);

  // Validate task data
  const validateTask = useCallback((task) => {
    if (!task.title || typeof task.title !== "string") {
      throw new Error("Task title is required and must be a string");
    }
    if (task.priority && !["low", "medium", "high"].includes(task.priority)) {
      throw new Error("Invalid priority level");
    }
    if (task.dueDate && isNaN(new Date(task.dueDate).getTime())) {
      throw new Error("Invalid due date");
    }
    return true;
  }, []);

  // Add task with validation
  const addTask = useCallback((task) => {
    try {
      validateTask(task);
      const newTask = {
        id: ++taskIdCounter,
        ...task,
        status: "active",
        createdAt: new Date().toISOString(),
        dependencies: task.dependencies || [],
        comments: [],
      };

      setState((prevState) => ({
        ...prevState,
        tasks: [...prevState.tasks, newTask],
        error: null,
      }));

      // Store in history for undo
      setHistory((prev) => [...prev, state.tasks]);

      return newTask;
    } catch (error) {
      setState((prevState) => ({
        ...prevState,
        error: error.message,
      }));
      throw error;
    }
  }, [state.tasks, validateTask]);

  // Update task
  const updateTask = useCallback((id, updates) => {
    try {
      validateTask({ ...state.tasks.find((t) => t.id === id), ...updates });

      setState((prevState) => ({
        ...prevState,
        tasks: prevState.tasks.map((task) =>
          task.id === id ? { ...task, ...updates, updatedAt: new Date().toISOString() } : task
        ),
        error: null,
      }));

      setHistory((prev) => [...prev, state.tasks]);
    } catch (error) {
      setState((prevState) => ({
        ...prevState,
        error: error.message,
      }));
      throw error;
    }
  }, [state.tasks, validateTask]);

  // Delete task
  const deleteTask = useCallback((id) => {
    setState((prevState) => ({
      ...prevState,
      tasks: prevState.tasks.filter((task) => task.id !== id),
      error: null,
    }));
    setHistory((prev) => [...prev, state.tasks]);
  }, [state.tasks]);

  // Complete task with validation
  const completeTask = useCallback((id) => {
    const task = state.tasks.find((t) => t.id === id);
    if (!task) {
      setState((prevState) => ({
        ...prevState,
        error: "Task not found",
      }));
      return;
    }

    // Check if all dependencies are completed
    const allDependenciesCompleted = task.dependencies.every((depId) => {
      const depTask = state.tasks.find((t) => t.id === depId);
      return depTask && depTask.status === "completed";
    });

    if (!allDependenciesCompleted) {
      setState((prevState) => ({
        ...prevState,
        error: "Cannot complete task: some dependencies are not completed",
      }));
      return;
    }

    updateTask(id, { status: "completed", completedAt: new Date().toISOString() });
  }, [state.tasks, updateTask]);

  // Filter and sort tasks
  const getFilteredAndSortedTasks = useCallback(() => {
    let filtered = state.tasks;

    // Apply filter
    if (state.filter === "active") {
      filtered = filtered.filter((task) => task.status !== "completed");
    } else if (state.filter === "completed") {
      filtered = filtered.filter((task) => task.status === "completed");
    }

    // Apply sort
    if (state.sort === "priority") {
      const priorityOrder = { high: 0, medium: 1, low: 2 };
      filtered = filtered.sort(
        (a, b) => priorityOrder[a.priority] - priorityOrder[b.priority]
      );
    } else if (state.sort === "date") {
      filtered = filtered.sort(
        (a, b) => new Date(b.createdAt) - new Date(a.createdAt)
      );
    } else if (state.sort === "status") {
      filtered = filtered.sort(
        (a, b) =>
          (a.status === "completed" ? 1 : 0) -
          (b.status === "completed" ? 1 : 0)
      );
    }

    return filtered;
  }, [state.tasks, state.filter, state.sort]);

  // Add comment to task
  const addCommentToTask = useCallback(
    (taskId, comment) => {
      if (!comment || comment.trim().length === 0) {
        setState((prevState) => ({
          ...prevState,
          error: "Comment cannot be empty",
        }));
        return;
      }

      const newComment = {
        id: Date.now(),
        text: comment,
        createdAt: new Date().toISOString(),
        author: "Current User",
      };

      setState((prevState) => ({
        ...prevState,
        tasks: prevState.tasks.map((task) =>
          task.id === taskId
            ? { ...task, comments: [...task.comments, newComment] }
            : task
        ),
        error: null,
      }));
    },
    []
  );

  // Add task dependency
  const addTaskDependency = useCallback(
    (taskId, dependencyId) => {
      // Check for circular dependency
      const checkCircularDep = (id, depId, tasks) => {
        const task = tasks.find((t) => t.id === depId);
        if (!task) return false;

        if (task.dependencies.includes(id)) return true;

        return task.dependencies.some((dep) => checkCircularDep(id, dep, tasks));
      };

      if (checkCircularDep(taskId, dependencyId, state.tasks)) {
        setState((prevState) => ({
          ...prevState,
          error: "Adding this dependency would create a circular dependency",
        }));
        return;
      }

      setState((prevState) => ({
        ...prevState,
        tasks: prevState.tasks.map((task) =>
          task.id === taskId
            ? {
                ...task,
                dependencies: [
                  ...new Set([...task.dependencies, dependencyId]),
                ],
              }
            : task
        ),
        error: null,
      }));
    },
    [state.tasks]
  );

  // Undo last action
  const undo = useCallback(() => {
    if (history.length === 0) {
      setState((prevState) => ({
        ...prevState,
        error: "No actions to undo",
      }));
      return;
    }

    const previousTasks = history[history.length - 1];
    setState((prevState) => ({
      ...prevState,
      tasks: previousTasks,
    }));
    setHistory((prev) => prev.slice(0, -1));
  }, [history]);

  // Set filter
  const setFilter = useCallback((filter) => {
    setState((prevState) => ({
      ...prevState,
      filter,
    }));
  }, []);

  // Set sort
  const setSort = useCallback((sort) => {
    setState((prevState) => ({
      ...prevState,
      sort,
    }));
  }, []);

  // Clear error
  const clearError = useCallback(() => {
    setState((prevState) => ({
      ...prevState,
      error: null,
    }));
  }, []);

  const value = {
    tasks: state.tasks,
    filteredTasks: getFilteredAndSortedTasks(),
    loading: state.loading,
    error: state.error,
    filter: state.filter,
    sort: state.sort,
    addTask,
    updateTask,
    deleteTask,
    completeTask,
    addCommentToTask,
    addTaskDependency,
    undo,
    setFilter,
    setSort,
    clearError,
  };

  return <TaskContext.Provider value={value}>{children}</TaskContext.Provider>;
};
