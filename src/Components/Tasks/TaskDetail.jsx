import { useTask } from "../../Contexts/TaskContext";
import { useParams, useNavigate } from "react-router-dom";
import { useState } from "react";

export default function TaskDetail() {
  const { tasks, addCommentToTask, completeTask, addTaskDependency, error, clearError } = useTask();
  const { id } = useParams();
  const navigate = useNavigate();
  const [newComment, setNewComment] = useState("");

  const task = tasks.find((t) => t.id === parseInt(id));

  if (!task) {
    return (
      <div className="text-center py-12">
        <p className="text-red-600 text-lg">Task not found</p>
        <button
          onClick={() => navigate("/tasks")}
          className="mt-4 bg-blue-600 text-white px-4 py-2 rounded"
        >
          Back to Tasks
        </button>
      </div>
    );
  }

  const handleAddComment = () => {
    if (!newComment.trim()) return;

    try {
      addCommentToTask(task.id, newComment);
      setNewComment("");
    } catch {
      // Error handled by context
    }
  };

  const handleComplete = () => {
    try {
      completeTask(task.id);
    } catch {
      // Error handled by context
    }
  };

  return (
    <div className="max-w-4xl mx-auto">
      <button
        onClick={() => navigate("/tasks")}
        className="mb-4 text-blue-600 hover:underline"
      >
        ← Back to Tasks
      </button>

      {error && (
        <div className="mb-4 p-3 bg-red-100 border border-red-400 text-red-700 rounded">
          {error}
          <button 
            onClick={clearError}
            className="ml-2 underline"
          >
            Dismiss
          </button>
        </div>
      )}

      <div className="bg-white rounded-lg shadow-lg p-6">
        <div className="flex justify-between items-start mb-6">
          <h1 className="text-3xl font-bold">{task.title}</h1>
          <div className="flex gap-2">
            {task.status !== "completed" && (
              <button
                onClick={handleComplete}
                className="bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600"
                data-testid="complete-btn"
              >
                Complete
              </button>
            )}
            <button
              onClick={() => navigate(`/task/${task.id}/edit`)}
              className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
            >
              Edit
            </button>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-4 mb-6">
          <div>
            <p className="text-gray-600 text-sm">Status</p>
            <p className="text-lg font-semibold">{task.status}</p>
          </div>
          <div>
            <p className="text-gray-600 text-sm">Priority</p>
            <p className="text-lg font-semibold">{task.priority}</p>
          </div>
          <div>
            <p className="text-gray-600 text-sm">Created</p>
            <p className="text-sm">{new Date(task.createdAt).toLocaleDateString()}</p>
          </div>
        </div>

        <div className="mb-6 pb-6 border-b">
          <h2 className="text-xl font-bold mb-2">Description</h2>
          <p className="text-gray-700">{task.description || "No description"}</p>
        </div>

        <div className="mb-6 pb-6 border-b">
          <h2 className="text-xl font-bold mb-4">Comments ({task.comments.length})</h2>
          
          <div className="space-y-4 mb-4">
            {task.comments.map((comment) => (
              <div key={comment.id} className="bg-gray-100 p-3 rounded">
                <p className="font-medium text-sm">{comment.author}</p>
                <p className="text-gray-700">{comment.text}</p>
                <p className="text-xs text-gray-500">
                  {new Date(comment.createdAt).toLocaleString()}
                </p>
              </div>
            ))}
          </div>

          <div className="flex gap-2">
            <input
              type="text"
              value={newComment}
              onChange={(e) => setNewComment(e.target.value)}
              placeholder="Add a comment..."
              className="flex-1 border border-gray-300 rounded px-3 py-2"
              data-testid="comment-input"
            />
            <button
              onClick={handleAddComment}
              className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
              data-testid="comment-btn"
            >
              Add
            </button>
          </div>
        </div>

        {task.dependencies.length > 0 && (
          <div>
            <h2 className="text-xl font-bold mb-2">Dependencies ({task.dependencies.length})</h2>
            <ul className="list-disc list-inside">
              {task.dependencies.map((depId) => {
                const depTask = tasks.find((t) => t.id === depId);
                return (
                  <li key={depId}>
                    {depTask ? depTask.title : `Task ${depId}`}
                  </li>
                );
              })}
            </ul>
          </div>
        )}
      </div>
    </div>
  );
}
