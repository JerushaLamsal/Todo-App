import { format } from "date-fns";

const TaskCard = ({ task, onToggle, onEdit, onDelete }) => {
  const dueLabel = task.dueDate ? format(new Date(task.dueDate), "PPP p") : "No due date";

  return (
    <article className={`task-card ${task.status === "Completed" ? "done" : ""}`}>
      <div className="task-card-head">
        <h4>{task.title}</h4>
        <span className={`priority ${task.priority.toLowerCase()}`}>{task.priority}</span>
      </div>

      <p className="task-description">{task.description || "No description"}</p>

      <div className="task-meta">
        <small>Status: {task.status}</small>
        <small>Due: {dueLabel}</small>
        <small>Project: {task.project?.name || "General"}</small>
      </div>

      <div className="task-actions">
        <button
          type="button"
          onClick={() => onToggle(task)}
          className={task.status === "Completed" ? "ghost-btn" : "primary-btn"}
        >
          {task.status === "Completed" ? "Mark Pending" : "Mark Completed"}
        </button>
        <button type="button" className="ghost-btn" onClick={() => onEdit(task)}>
          Edit
        </button>
        <button type="button" className="danger-btn" onClick={() => onDelete(task._id)}>
          Delete
        </button>
      </div>
    </article>
  );
};

export default TaskCard;
