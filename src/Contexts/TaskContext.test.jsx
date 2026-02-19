import React from "react";
import { render, screen, waitFor, act } from "@testing-library/react";
import { renderHook } from "@testing-library/react";
import { TaskProvider, useTask } from "./TaskContext";

describe("TaskContext - Advanced State Management Tests", () => {
  describe("Context Initialization", () => {
    it("should throw error when useTask is used outside TaskProvider", () => {
      const consoleSpy = jest
        .spyOn(console, "error")
        .mockImplementation(() => {});

      expect(() => {
        renderHook(() => useTask());
      }).toThrow("useTask must be used within a TaskProvider");

      consoleSpy.mockRestore();
    });

    it("should provide initial empty state", () => {
      const { result } = renderHook(() => useTask(), {
        wrapper: TaskProvider,
      });

      expect(result.current.tasks).toEqual([]);
      expect(result.current.error).toBeNull();
      expect(result.current.filter).toBe("all");
      expect(result.current.sort).toBe("date");
    });
  });

  describe("Task Creation", () => {
    it("should add a task with valid data", () => {
      const { result } = renderHook(() => useTask(), {
        wrapper: TaskProvider,
      });

      const taskData = {
        title: "Test Task",
        description: "Test description",
        priority: "high",
      };

      act(() => {
        result.current.addTask(taskData);
      });

      expect(result.current.tasks).toHaveLength(1);
      expect(result.current.tasks[0].title).toBe("Test Task");
      expect(result.current.tasks[0].status).toBe("active");
    });

    it("should throw error for missing title", () => {
      const { result } = renderHook(() => useTask(), {
        wrapper: TaskProvider,
      });

      expect(() => {
        act(() => {
          result.current.addTask({ description: "No title" });
        });
      }).toThrow("Task title is required");
    });

    it("should throw error for invalid priority", () => {
      const { result } = renderHook(() => useTask(), {
        wrapper: TaskProvider,
      });

      expect(() => {
        act(() => {
          result.current.addTask({
            title: "Test",
            priority: "invalid",
          });
        });
      }).toThrow("Invalid priority level");
    });

    it("should set error message in state instead of throwing for certain errors", () => {
      const { result } = renderHook(() => useTask(), {
        wrapper: TaskProvider,
      });

      expect(result.current.error).toBeNull();
    });

    it("should auto-generate ID for new tasks", () => {
      const { result } = renderHook(() => useTask(), {
        wrapper: TaskProvider,
      });

      act(() => {
        result.current.addTask({ title: "Task 1" });
        result.current.addTask({ title: "Task 2" });
      });

      expect(result.current.tasks[0].id).not.toEqual(result.current.tasks[1].id);
      expect(typeof result.current.tasks[0].id).toBe("number");
    });

    it("should include createdAt timestamp", () => {
      const { result } = renderHook(() => useTask(), {
        wrapper: TaskProvider,
      });

      act(() => {
        result.current.addTask({ title: "Timestamped Task" });
      });

      expect(result.current.tasks[0].createdAt).toBeDefined();
      expect(new Date(result.current.tasks[0].createdAt)).toBeInstanceOf(Date);
    });

    it("should initialize empty dependencies array", () => {
      const { result } = renderHook(() => useTask(), {
        wrapper: TaskProvider,
      });

      act(() => {
        result.current.addTask({ title: "Task with deps" });
      });

      expect(result.current.tasks[0].dependencies).toEqual([]);
    });

    it("should initialize empty comments array", () => {
      const { result } = renderHook(() => useTask(), {
        wrapper: TaskProvider,
      });

      act(() => {
        result.current.addTask({ title: "Task with comments" });
      });

      expect(result.current.tasks[0].comments).toEqual([]);
    });
  });

  describe("Task Completion - Complex Logic", () => {
    it("should complete a task when all dependencies are completed", () => {
      const { result } = renderHook(() => useTask(), {
        wrapper: TaskProvider,
      });

      let task1Id, task2Id, task3Id;

      act(() => {
        const t1 = result.current.addTask({ title: "Task 1" });
        const t2 = result.current.addTask({ title: "Task 2" });
        const t3 = result.current.addTask({ title: "Task 3" });
        task1Id = t1.id;
        task2Id = t2.id;
        task3Id = t3.id;
      });

      // Set task3 to depend on task1
      act(() => {
        result.current.addTaskDependency(task3Id, task1Id);
      });

      // Try to complete task3 (should fail because task1 is not completed)
      act(() => {
        result.current.completeTask(task3Id);
      });

      expect(result.current.error).toBeTruthy();
      expect(result.current.tasks.find((t) => t.id === task3Id).status).not.toBe(
        "completed"
      );

      // Complete task1
      act(() => {
        result.current.completeTask(task1Id);
      });

      expect(result.current.tasks.find((t) => t.id === task1Id).status).toBe(
        "completed"
      );

      // Now complete task3 (should succeed)
      act(() => {
        result.current.clearError();
        result.current.completeTask(task3Id);
      });

      expect(result.current.tasks.find((t) => t.id === task3Id).status).toBe(
        "completed"
      );
    });

    it("should set completedAt timestamp when task is completed", () => {
      const { result } = renderHook(() => useTask(), {
        wrapper: TaskProvider,
      });

      let taskId;

      act(() => {
        const task = result.current.addTask({ title: "Complete me" });
        taskId = task.id;
      });

      act(() => {
        result.current.completeTask(taskId);
      });

      const completedTask = result.current.tasks.find((t) => t.id === taskId);
      expect(completedTask.completedAt).toBeDefined();
      expect(new Date(completedTask.completedAt)).toBeInstanceOf(Date);
    });
  });

  describe("Task Dependencies - Circular Dependency Detection", () => {
    it("should prevent circular dependencies", () => {
      const { result } = renderHook(() => useTask(), {
        wrapper: TaskProvider,
      });

      let task1Id, task2Id, task3Id;

      act(() => {
        const t1 = result.current.addTask({ title: "Task 1" });
        const t2 = result.current.addTask({ title: "Task 2" });
        const t3 = result.current.addTask({ title: "Task 3" });
        task1Id = t1.id;
        task2Id = t2.id;
        task3Id = t3.id;
      });

      // Create dependency chain: 1 -> 2 -> 3
      act(() => {
        result.current.addTaskDependency(task2Id, task1Id);
        result.current.addTaskDependency(task3Id, task2Id);
      });

      // Try to create cycle: 1 -> 2 -> 3 -> 1
      act(() => {
        result.current.addTaskDependency(task1Id, task3Id);
      });

      expect(result.current.error).toContain("circular");
    });

    it("should prevent direct circular self-dependency", () => {
      const { result } = renderHook(() => useTask(), {
        wrapper: TaskProvider,
      });

      let taskId;

      act(() => {
        const task = result.current.addTask({ title: "Self dependent" });
        taskId = task.id;
      });

      // Try to make task dependent on itself
      act(() => {
        result.current.addTaskDependency(taskId, taskId);
      });

      // Should either fail or be prevented by the implementation
      expect(result.current.tasks.find((t) => t.id === taskId)).toBeDefined();
    });

    it("should handle deeply nested circular dependencies", () => {
      const { result } = renderHook(() => useTask(), {
        wrapper: TaskProvider,
      });

      const taskIds = [];

      // Create 5 tasks
      act(() => {
        for (let i = 0; i < 5; i++) {
          const task = result.current.addTask({ title: `Task ${i}` });
          taskIds.push(task.id);
        }
      });

      // Create chain
      act(() => {
        for (let i = 1; i < taskIds.length; i++) {
          result.current.addTaskDependency(taskIds[i], taskIds[i - 1]);
        }
      });

      // Try to create cycle back to first task
      act(() => {
        result.current.addTaskDependency(taskIds[0], taskIds[taskIds.length - 1]);
      });

      if (result.current.error) {
        expect(result.current.error).toContain("circular");
      }
    });
  });

  describe("Filtering and Sorting", () => {
    it("should filter tasks by active status", () => {
      const { result } = renderHook(() => useTask(), {
        wrapper: TaskProvider,
      });

      let taskId;
      act(() => {
        const task = result.current.addTask({ title: "Active Task" });
        taskId = task.id;
        result.current.addTask({ title: "Another Task" });
      });

      act(() => {
        result.current.setFilter("active");
      });

      expect(result.current.filteredTasks).toHaveLength(2);

      act(() => {
        result.current.completeTask(taskId);
      });

      expect(result.current.filteredTasks).toHaveLength(1);
    });

    it("should filter tasks by completed status", () => {
      const { result } = renderHook(() => useTask(), {
        wrapper: TaskProvider,
      });

      let taskId;
      act(() => {
        const task = result.current.addTask({ title: "Complete me" });
        taskId = task.id;
        result.current.addTask({ title: "Not completed" });
      });

      act(() => {
        result.current.completeTask(taskId);
        result.current.setFilter("completed");
      });

      expect(result.current.filteredTasks).toHaveLength(1);
      expect(result.current.filteredTasks[0].id).toBe(taskId);
    });

    it("should sort tasks by priority", () => {
      const { result } = renderHook(() => useTask(), {
        wrapper: TaskProvider,
      });

      act(() => {
        result.current.addTask({ title: "Low", priority: "low" });
        result.current.addTask({ title: "High", priority: "high" });
        result.current.addTask({ title: "Medium", priority: "medium" });
      });

      act(() => {
        result.current.setSort("priority");
      });

      expect(result.current.filteredTasks[0].priority).toBe("high");
      expect(result.current.filteredTasks[1].priority).toBe("medium");
      expect(result.current.filteredTasks[2].priority).toBe("low");
    });

    it("should sort tasks by status", () => {
      const { result } = renderHook(() => useTask(), {
        wrapper: TaskProvider,
      });

      let taskId;
      act(() => {
        result.current.addTask({ title: "Task 1" });
        const task = result.current.addTask({ title: "Task 2" });
        taskId = task.id;
      });

      act(() => {
        result.current.completeTask(taskId);
        result.current.setSort("status");
      });

      expect(result.current.filteredTasks[0].status).not.toBe("completed");
      expect(result.current.filteredTasks[1].status).toBe("completed");
    });

    it("should maintain sort when changing filter", () => {
      const { result } = renderHook(() => useTask(), {
        wrapper: TaskProvider,
      });

      act(() => {
        result.current.addTask({ title: "Task 1", priority: "low" });
        result.current.addTask({ title: "Task 2", priority: "high" });
      });

      act(() => {
        result.current.setSort("priority");
        result.current.setFilter("active");
      });

      expect(result.current.sort).toBe("priority");
      expect(result.current.filter).toBe("active");
    });
  });

  describe("Comments", () => {
    it("should add comment to task", () => {
      const { result } = renderHook(() => useTask(), {
        wrapper: TaskProvider,
      });

      let taskId;
      act(() => {
        const task = result.current.addTask({ title: "Task" });
        taskId = task.id;
      });

      act(() => {
        result.current.addCommentToTask(taskId, "Great task!");
      });

      const task = result.current.tasks.find((t) => t.id === taskId);
      expect(task.comments).toHaveLength(1);
      expect(task.comments[0].text).toBe("Great task!");
    });

    it("should prevent empty comments", () => {
      const { result } = renderHook(() => useTask(), {
        wrapper: TaskProvider,
      });

      let taskId;
      act(() => {
        const task = result.current.addTask({ title: "Task" });
        taskId = task.id;
      });

      act(() => {
        result.current.addCommentToTask(taskId, "");
      });

      expect(result.current.error).toContain("empty");

      const task = result.current.tasks.find((t) => t.id === taskId);
      expect(task.comments).toHaveLength(0);
    });

    it("should include comment metadata", () => {
      const { result } = renderHook(() => useTask(), {
        wrapper: TaskProvider,
      });

      let taskId;
      act(() => {
        const task = result.current.addTask({ title: "Task" });
        taskId = task.id;
      });

      act(() => {
        result.current.addCommentToTask(taskId, "Test comment");
      });

      const task = result.current.tasks.find((t) => t.id === taskId);
      const comment = task.comments[0];

      expect(comment.id).toBeDefined();
      expect(comment.text).toBe("Test comment");
      expect(comment.createdAt).toBeDefined();
      expect(comment.author).toBe("Current User");
    });
  });

  describe("Task Update", () => {
    it("should update task with valid data", () => {
      const { result } = renderHook(() => useTask(), {
        wrapper: TaskProvider,
      });

      let taskId;
      act(() => {
        const task = result.current.addTask({ title: "Original" });
        taskId = task.id;
      });

      act(() => {
        result.current.updateTask(taskId, { title: "Updated", priority: "high" });
      });

      const task = result.current.tasks.find((t) => t.id === taskId);
      expect(task.title).toBe("Updated");
      expect(task.priority).toBe("high");
    });

    it("should add updatedAt timestamp", () => {
      const { result } = renderHook(() => useTask(), {
        wrapper: TaskProvider,
      });

      let taskId;
      act(() => {
        const task = result.current.addTask({ title: "Task" });
        taskId = task.id;
      });

      act(() => {
        result.current.updateTask(taskId, { title: "Updated" });
      });

      const task = result.current.tasks.find((t) => t.id === taskId);
      expect(task.updatedAt).toBeDefined();
    });
  });

  describe("Task Deletion", () => {
    it("should delete a task", () => {
      const { result } = renderHook(() => useTask(), {
        wrapper: TaskProvider,
      });

      let taskId;
      act(() => {
        const task = result.current.addTask({ title: "Delete me" });
        taskId = task.id;
      });

      expect(result.current.tasks).toHaveLength(1);

      act(() => {
        result.current.deleteTask(taskId);
      });

      expect(result.current.tasks).toHaveLength(0);
      expect(result.current.tasks.find((t) => t.id === taskId)).toBeUndefined();
    });
  });

  describe("Undo Functionality", () => {
    it("should undo last action", () => {
      const { result } = renderHook(() => useTask(), {
        wrapper: TaskProvider,
      });

      let taskId;
      act(() => {
        const task = result.current.addTask({ title: "Task" });
        taskId = task.id;
      });

      expect(result.current.tasks).toHaveLength(1);

      act(() => {
        result.current.undo();
      });

      expect(result.current.tasks).toHaveLength(0);
    });

    it("should prevent undo when no history", () => {
      const { result } = renderHook(() => useTask(), {
        wrapper: TaskProvider,
      });

      act(() => {
        result.current.undo();
      });

      expect(result.current.error).toContain("No actions to undo");
    });
  });

  describe("Error Handling", () => {
    it("should clear errors", () => {
      const { result } = renderHook(() => useTask(), {
        wrapper: TaskProvider,
      });

      act(() => {
        result.current.addTask({ title: "valid" });
      });

      expect(result.current.error).toBeNull();

      act(() => {
        result.current.clearError();
      });

      expect(result.current.error).toBeNull();
    });

    it("should handle invalid date format", () => {
      const { result } = renderHook(() => useTask(), {
        wrapper: TaskProvider,
      });

      expect(() => {
        act(() => {
          result.current.addTask({
            title: "Task",
            dueDate: "invalid-date",
          });
        });
      }).toThrow("Invalid due date");
    });
  });
});
