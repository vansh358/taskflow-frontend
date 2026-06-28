const STATUS_LABELS = { todo: "To Do", "in-progress": "In Progress", done: "Done" };
const PRIORITY_LABELS = { low: "Low", medium: "Medium", high: "High" };

export default function TaskCard({ task, onEdit, onDelete, onStatusChange }) {
  const isOverdue = task.dueDate && new Date(task.dueDate) < new Date() && task.status !== "done";

  const nextStatus = {
    todo: "in-progress",
    "in-progress": "done",
    done: "todo",
  };

  const formatDate = (d) =>
    new Date(d).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });

  return (
    <div className={`task-card priority-${task.priority} status-${task.status}`}>
      <div className="task-card-header">
        <div className="task-meta">
          <span className={`badge badge-priority-${task.priority}`}>
            {PRIORITY_LABELS[task.priority]}
          </span>
          <span className={`badge badge-status-${task.status}`}>
            {STATUS_LABELS[task.status]}
          </span>
        </div>
        <div className="task-actions">
          <button className="icon-btn" onClick={() => onEdit(task)} title="Edit">✏️</button>
          <button className="icon-btn icon-btn-danger" onClick={() => onDelete(task._id)} title="Delete">🗑️</button>
        </div>
      </div>

      <h3 className={`task-title ${task.status === "done" ? "done-title" : ""}`}>
        {task.title}
      </h3>

      {task.description && (
        <p className="task-description">{task.description}</p>
      )}

      <div className="task-card-footer">
        {task.dueDate && (
          <span className={`due-date ${isOverdue ? "overdue" : ""}`}>
            📅 {isOverdue ? "Overdue · " : ""}{formatDate(task.dueDate)}
          </span>
        )}
        <button
          className="btn btn-sm btn-outline"
          onClick={() => onStatusChange(task._id, nextStatus[task.status])}
        >
          → {STATUS_LABELS[nextStatus[task.status]]}
        </button>
      </div>
    </div>
  );
}
