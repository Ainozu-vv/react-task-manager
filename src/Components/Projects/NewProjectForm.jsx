import { useState } from "react";
import { useProject } from "../../Contexts/ProjectContext";
import { useNavigate } from "react-router-dom";

export default function NewProjectForm() {
  const { addProject, error, clearError } = useProject();
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: "",
    description: "",
  });
  const [validationErrors, setValidationErrors] = useState({});

  const validateForm = () => {
    const errors = {};

    if (!formData.name.trim()) {
      errors.name = "Project name is required";
    } else if (formData.name.length < 3) {
      errors.name = "Project name must be at least 3 characters";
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
      addProject(formData);
      setFormData({
        name: "",
        description: "",
      });
      navigate("/projects");
    } catch (err) {
      // Error handled by context
    }
  };

  return (
    <div className="max-w-2xl mx-auto p-6 bg-white rounded-lg shadow-md">
      <h2 className="text-2xl font-bold mb-6">Create New Project</h2>

      {error && (
        <div className="mb-4 p-3 bg-red-100 border border-red-400 text-red-700 rounded">
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label htmlFor="name" className="block text-sm font-medium mb-1">
            Project Name *
          </label>
          <input
            id="name"
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            placeholder="Enter project name"
            className="w-full border border-gray-300 rounded px-3 py-2"
            data-testid="name-input"
          />
          {validationErrors.name && (
            <span className="text-red-500 text-sm">{validationErrors.name}</span>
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
            placeholder="Enter project description"
            className="w-full border border-gray-300 rounded px-3 py-2"
            rows="4"
            data-testid="description-input"
          />
        </div>

        <div className="flex gap-4">
          <button
            type="submit"
            className="flex-1 bg-blue-600 text-white font-medium py-2 rounded hover:bg-blue-700 transition"
            data-testid="submit-btn"
          >
            Create Project
          </button>
          <button
            type="button"
            onClick={() => navigate("/projects")}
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
