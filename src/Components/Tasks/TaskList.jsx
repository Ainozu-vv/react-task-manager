import { useTask } from "../../Contexts/TaskContext";
import { Link } from "react-router-dom";

export default function TaskList() {
  const {
    filteredTasks,
    filter,
    sort,
    setFilter,
    setSort,
    deleteTask,
    completeTask,
    error,
    clearError,
  } = useTask();

  const handleCompleteTask = (id) => {
    try {
      completeTask(id);
    } catch {
      // Error is handled by context
    }
  };

  const handleDeleteTask = (id) => {
    if (confirm("Are you sure you want to delete this task?")) {
      deleteTask(id);
    }
  };

  const getPriorityColor = (priority) => {
    switch (priority) {
      case "high":
        return "text-red-600";
      case "medium":
        return "text-yellow-600";
      case "low":
        return "text-green-600";
      default:
        return "text-gray-600";
    }
  };

  const getStatusBadge = (status) => {
    const badges = {
      active: "bg-blue-100 text-blue-800",
      completed: "bg-green-100 text-green-800",
      pending: "bg-yellow-100 text-yellow-800",
    };
    return badges[status] || "bg-gray-100 text-gray-800";
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold">Tasks</h1>
        <Link
          to="/new-task"
          className="bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600"
        >
          + New Task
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

      <div className="flex gap-4">
        <div>
          <label htmlFor="filter-select" className="block text-sm font-medium mb-2">Filter</label>
          <select
            id="filter-select"
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            className="border border-gray-300 rounded px-3 py-2"
            data-testid="filter-select"
          >
            <option value="all">All Tasks</option>
            <option value="active">Active Only</option>
            <option value="completed">Completed Only</option>
          </select>
        </div>

        <div>
          <label htmlFor="sort-select" className="block text-sm font-medium mb-2">Sort By</label>
          <select
            id="sort-select"
            value={sort}
            onChange={(e) => setSort(e.target.value)}
            className="border border-gray-300 rounded px-3 py-2"
            data-testid="sort-select"
          >
            <option value="date">Date</option>
            <option value="priority">Priority</option>
            <option value="status">Status</option>
          </select>
        </div>
      </div>

      {filteredTasks.length === 0 ? (
        <div className="text-center py-12 text-gray-500">
          <p className="text-lg">No tasks found</p>
          <p className="text-sm">
            {filter !== "all"
              ? `Try changing your filter settings`
              : "Create your first task!"}
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {filteredTasks.map((task) => (
            <div
              key={task.id}
              className="p-4 bg-white rounded-lg shadow hover:shadow-md transition border-l-4 border-blue-500"
              data-testid={`task-item-${task.id}`}
            >
              <div className="flex justify-between items-start">
                <div className="flex-1">
                  <Link
                    to={`/task/${task.id}`}
                    className="text-xl font-semibold hover:text-blue-600"
                  >
                    {task.title}
                  </Link>
                  <p className="text-gray-600 mt-2">{task.description}</p>
                  <div className="flex gap-2 mt-3">
                    <span className={`text-sm font-medium ${getPriorityColor(task.priority)}`}>
                      {task.priority.charAt(0).toUpperCase() + task.priority.slice(1)} Priority
                    </span>
                    <span className={`text-xs px-2 py-1 rounded ${getStatusBadge(task.status)}`}>
                      {task.status}
                    </span>
                  </div>
                </div>

                <div className="flex gap-2">
                  {task.status !== "completed" && (
                    <button
                      onClick={() => handleCompleteTask(task.id)}
                      className="bg-green-500 text-white px-3 py-1 rounded text-sm hover:bg-green-600"
                      data-testid={`complete-btn-${task.id}`}
                    >
                      Complete
                    </button>
                  )}
                  <Link
                    to={`/task/${task.id}/edit`}
                    className="bg-blue-500 text-white px-3 py-1 rounded text-sm hover:bg-blue-600"
                  >
                    Edit
                  </Link>
                  <button
                    onClick={() => handleDeleteTask(task.id)}
                    className="bg-red-500 text-white px-3 py-1 rounded text-sm hover:bg-red-600"
                    data-testid={`delete-btn-${task.id}`}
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
