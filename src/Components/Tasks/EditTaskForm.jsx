import { useState, useEffect } from "react";
import { useTask } from "../../Contexts/TaskContext";
import { useParams, useNavigate } from "react-router-dom";

export default function EditTaskForm() {
  const { tasks, updateTask, error, clearError } = useTask();
  const { id } = useParams();
  const navigate = useNavigate();
  const [formData, setFormData] = useState(null);
  const [validationErrors, setValidationErrors] = useState({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Add a slight delay to ensure loading state shows
    const timer = setTimeout(() => {
      const task = tasks.find((t) => t.id === parseInt(id));
      if (task) {
        setFormData({
          title: task.title,
          description: task.description,
          priority: task.priority,
          dueDate: task.dueDate || "",
          status: task.status,
        });
      } else {
        setFormData(null);
      }
      setLoading(false);
    }, 0);
    
    return () => clearTimeout(timer);
  }, [id, tasks]);

  if (loading) {
    return <div className="text-center py-12">Loading task...</div>;
  }

  if (!formData) {
    return (
      <div className="text-center py-12 text-red-600">
        Task not found. <a href="/tasks" className="underline">Go back</a>
      </div>
    );
  }

  const validateForm = () => {
    const errors = {};

    if (!formData.title.trim()) {
      errors.title = "Title is required";
    } else if (formData.title.length < 3) {
      errors.title = "Title must be at least 3 characters";
    }

    setValidationErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
    setValidationErrors((prev) => ({
      ...prev,
      [name]: "",
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    clearError();

    if (!validateForm()) {
      return;
    }

    try {
      updateTask(parseInt(id), formData);
      navigate("/tasks");
    } catch (err) {
      // Error handled by context
    }
  };

  return (
    <div className="max-w-2xl mx-auto p-6 bg-white rounded-lg shadow-md">
      <h2 className="text-2xl font-bold mb-6">Edit Task</h2>

      {error && (
        <div className="mb-4 p-3 bg-red-100 border border-red-400 text-red-700 rounded">
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label htmlFor="title" className="block text-sm font-medium mb-1">
            Task Title *
          </label>
          <input
            id="title"
            type="text"
            name="title"
            value={formData.title}
            onChange={handleChange}
            className="w-full border border-gray-300 rounded px-3 py-2"
            data-testid="title-input"
          />
          {validationErrors.title && (
            <span className="text-red-500 text-sm">{validationErrors.title}</span>
          )}
        </div>

        <div>
          <label htmlFor="description" className="block text-sm font-medium mb-1">
            Description
          </label>
          <textarea
            id="description"
            name="description"
            value={formData.description}
            onChange={handleChange}
            className="w-full border border-gray-300 rounded px-3 py-2"
            rows="4"
            data-testid="description-input"
          />
        </div>

        <div>
          <label htmlFor="priority" className="block text-sm font-medium mb-1">
            Priority
          </label>
          <select
            id="priority"
            name="priority"
            value={formData.priority}
            onChange={handleChange}
            className="w-full border border-gray-300 rounded px-3 py-2"
            data-testid="priority-select"
          >
            <option value="low">Low</option>
            <option value="medium">Medium</option>
            <option value="high">High</option>
          </select>
        </div>

        <div>
          <label htmlFor="status" className="block text-sm font-medium mb-1">
            Status
          </label>
          <select
            id="status"
            name="status"
            value={formData.status}
            onChange={handleChange}
            className="w-full border border-gray-300 rounded px-3 py-2"
            data-testid="status-select"
          >
            <option value="active">Active</option>
            <option value="pending">Pending</option>
            <option value="completed">Completed</option>
          </select>
        </div>

        <div className="flex gap-4">
          <button
            type="submit"
            className="flex-1 bg-blue-600 text-white font-medium py-2 rounded hover:bg-blue-700 transition"
            data-testid="submit-btn"
          >
            Save Changes
          </button>
          <button
            type="button"
            onClick={() => navigate("/tasks")}
            className="flex-1 bg-gray-400 text-white font-medium py-2 rounded hover:bg-gray-500 transition"
            data-testid="cancel-btn"
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
}
