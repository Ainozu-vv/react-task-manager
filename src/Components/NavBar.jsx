import { Link } from "react-router-dom";
import { useTask } from "../Contexts/TaskContext";
import { useProject } from "../Contexts/ProjectContext";

export default function NavBar() {
  const { tasks } = useTask();
  const { projects } = useProject();

  const activeTasks = tasks.filter((task) => task.status !== "completed");

  return (
    <nav className="fixed top-0 left-0 right-0 bg-blue-600 text-white shadow-lg z-50">
      <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
        <Link to="/" className="text-2xl font-bold">
          📋 Task Manager
        </Link>
        <div className="flex gap-6 items-center">
          <Link
            to="/tasks"
            className="hover:bg-blue-700 px-3 py-2 rounded transition"
          >
            Tasks ({activeTasks.length})
          </Link>
          <Link
            to="/projects"
            className="hover:bg-blue-700 px-3 py-2 rounded transition"
          >
            Projects ({projects.length})
          </Link>
          <Link
            to="/new-task"
            className="bg-green-500 hover:bg-green-600 px-3 py-2 rounded transition"
          >
            + New Task
          </Link>
        </div>
      </div>
    </nav>
  );
}
