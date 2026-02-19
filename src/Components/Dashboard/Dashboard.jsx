import { useTask } from "../../Contexts/TaskContext";
import { useProject } from "../../Contexts/ProjectContext";
import { Link } from "react-router-dom";

export default function Dashboard() {
  const { tasks, filter, sort, setFilter, setSort } = useTask();
  const { projects } = useProject();

  const completedTasks = tasks.filter((t) => t.status === "completed");
  const activeTasks = tasks.filter((t) => t.status !== "completed");
  const highPriorityTasks = tasks.filter((t) => t.priority === "high" && t.status !== "completed");

  const getTasksByPriority = () => {
    const counts = { high: 0, medium: 0, low: 0 };
    tasks.forEach((task) => {
      if (task.status !== "completed") {
        counts[task.priority]++;
      }
    });
    return counts;
  };

  const priorityCounts = getTasksByPriority();

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-4xl font-bold mb-2">Dashboard</h1>
        <p className="text-gray-600">Welcome to your task management system</p>
      </div>

      {/* Statistics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-blue-100 p-6 rounded-lg">
          <p className="text-gray-600 text-sm">Total Tasks</p>
          <p className="text-3xl font-bold text-blue-600">{tasks.length}</p>
        </div>

        <div className="bg-green-100 p-6 rounded-lg">
          <p className="text-gray-600 text-sm">Completed</p>
          <p className="text-3xl font-bold text-green-600">{completedTasks.length}</p>
        </div>

        <div className="bg-yellow-100 p-6 rounded-lg">
          <p className="text-gray-600 text-sm">Active</p>
          <p className="text-3xl font-bold text-yellow-600">{activeTasks.length}</p>
        </div>

        <div className="bg-red-100 p-6 rounded-lg">
          <p className="text-gray-600 text-sm">High Priority</p>
          <p className="text-3xl font-bold text-red-600">{highPriorityTasks.length}</p>
        </div>
      </div>

      {/* Priority Breakdown */}
      <div className="bg-white p-6 rounded-lg shadow">
        <h2 className="text-2xl font-bold mb-4">Priority Breakdown</h2>
        <div className="space-y-3">
          <div>
            <div className="flex justify-between mb-1">
              <span className="font-medium">High Priority</span>
              <span className="text-red-600 font-bold">{priorityCounts.high}</span>
            </div>
            <div className="w-full bg-gray-200 rounded h-2">
              <div
                className="bg-red-500 h-2 rounded transition-all"
                style={{
                  width: `${tasks.length > 0 ? (priorityCounts.high / activeTasks.length) * 100 : 0}%`,
                }}
                data-testid="high-priority-bar"
              />
            </div>
          </div>

          <div>
            <div className="flex justify-between mb-1">
              <span className="font-medium">Medium Priority</span>
              <span className="text-yellow-600 font-bold">{priorityCounts.medium}</span>
            </div>
            <div className="w-full bg-gray-200 rounded h-2">
              <div
                className="bg-yellow-500 h-2 rounded transition-all"
                style={{
                  width: `${tasks.length > 0 ? (priorityCounts.medium / activeTasks.length) * 100 : 0}%`,
                }}
                data-testid="medium-priority-bar"
              />
            </div>
          </div>

          <div>
            <div className="flex justify-between mb-1">
              <span className="font-medium">Low Priority</span>
              <span className="text-green-600 font-bold">{priorityCounts.low}</span>
            </div>
            <div className="w-full bg-gray-200 rounded h-2">
              <div
                className="bg-green-500 h-2 rounded transition-all"
                style={{
                  width: `${tasks.length > 0 ? (priorityCounts.low / activeTasks.length) * 100 : 0}%`,
                }}
                data-testid="low-priority-bar"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Link
          to="/new-task"
          className="bg-gradient-to-r from-blue-500 to-blue-600 text-white p-6 rounded-lg hover:shadow-lg transition text-center font-bold"
        >
          + Create New Task
        </Link>
        <Link
          to="/new-project"
          className="bg-gradient-to-r from-green-500 to-green-600 text-white p-6 rounded-lg hover:shadow-lg transition text-center font-bold"
        >
          + Create New Project
        </Link>
      </div>

      {/* Recent Activity */}
      <div className="bg-white p-6 rounded-lg shadow">
        <h2 className="text-2xl font-bold mb-4">Quick Stats</h2>
        <div className="space-y-2 text-sm">
          <p>
            <span className="font-medium">{tasks.length}</span> total tasks
          </p>
          <p>
            <span className="font-medium">{projects.length}</span> projects
          </p>
          <p>
            <span className="font-medium">{((completedTasks.length / tasks.length) * 100).toFixed(0)}%</span> completion rate
          </p>
        </div>
      </div>
    </div>
  );
}
