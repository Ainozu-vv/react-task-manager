import { useProject } from "../../Contexts/ProjectContext";
import { Link } from "react-router-dom";

export default function ProjectList() {
  const { projects, deleteProject, error, clearError } = useProject();

  const handleDelete = (id) => {
    if (confirm("Are you sure you want to delete this project?")) {
      deleteProject(id);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold">Projects</h1>
        <Link
          to="/new-project"
          className="bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600"
          data-testid="new-project-btn"
        >
          + New Project
        </Link>
      </div>

      {error && (
        <div className="p-4 bg-red-100 border border-red-400 text-red-700 rounded">
          {error}
          <button
            onClick={clearError}
            className="ml-2 underline font-medium"
          >
            Dismiss
          </button>
        </div>
      )}

      {projects.length === 0 ? (
        <div className="text-center py-12 text-gray-500">
          <p className="text-lg">No projects yet</p>
          <p className="text-sm">Create your first project to organize your tasks!</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {projects.map((project) => (
            <div
              key={project.id}
              className="p-6 bg-white rounded-lg shadow hover:shadow-lg transition"
              data-testid={`project-card-${project.id}`}
            >
              <h3 className="text-xl font-bold mb-2">{project.name}</h3>
              <p className="text-gray-600 text-sm mb-4">{project.description}</p>
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-500">
                  {project.taskIds ? project.taskIds.length : 0} tasks
                </span>
                <div className="flex gap-2">
                  <button
                    onClick={() => handleDelete(project.id)}
                    className="bg-red-500 text-white px-3 py-1 rounded text-sm hover:bg-red-600"
                    data-testid={`delete-project-${project.id}`}
                  >
                    Delete
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
