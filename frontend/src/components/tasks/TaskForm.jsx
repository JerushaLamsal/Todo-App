import { useEffect, useState } from "react";

const initialForm = {
  title: "",
  description: "",
  priority: "Medium",
  status: "Pending",
  dueDate: "",
  reminderAt: "",
  project: "",
};

const TaskForm = ({ projects, onSubmit, editingTask, onCancelEdit }) => {
  const [form, setForm] = useState(initialForm);

  useEffect(() => {
    if (!editingTask) {
      setForm(initialForm);
      return;
    }

    setForm({
      title: editingTask.title || "",
      description: editingTask.description || "",
      priority: editingTask.priority || "Medium",
      status: editingTask.status || "Pending",
      dueDate: editingTask.dueDate ? editingTask.dueDate.slice(0, 16) : "",
      reminderAt: editingTask.reminderAt ? editingTask.reminderAt.slice(0, 16) : "",
      project: editingTask.project?._id || "",
    });
  }, [editingTask]);

  const handleChange = (event) => {
    setForm((prev) => ({ ...prev, [event.target.name]: event.target.value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    const payload = {
      ...form,
      dueDate: form.dueDate ? new Date(form.dueDate).toISOString() : null,
      reminderAt: form.reminderAt ? new Date(form.reminderAt).toISOString() : null,
      project: form.project || null,
    };

    await onSubmit(payload);

    if (!editingTask) {
      setForm(initialForm);
    }
  };

  return (
    <form className="task-form" onSubmit={handleSubmit}>
      <div className="section-head">
        <h3>{editingTask ? "Edit Task" : "Create Task"}</h3>
        <p className="muted">Add details and schedule before you submit.</p>
      </div>

      <div className="field-group">
        <label htmlFor="task-title">Task title</label>
        <input
          id="task-title"
          name="title"
          value={form.title}
          onChange={handleChange}
          placeholder="Task title"
          required
        />
      </div>

      <div className="field-group">
        <label htmlFor="task-description">Details</label>
        <textarea
          id="task-description"
          name="description"
          value={form.description}
          onChange={handleChange}
          rows={3}
          placeholder="Task details"
        />
      </div>

      <div className="grid-2">
        <div className="field-group">
          <label htmlFor="task-priority">Priority</label>
          <select id="task-priority" name="priority" value={form.priority} onChange={handleChange}>
            <option value="Low">Low Priority</option>
            <option value="Medium">Medium Priority</option>
            <option value="High">High Priority</option>
          </select>
        </div>

        <div className="field-group">
          <label htmlFor="task-status">Status</label>
          <select id="task-status" name="status" value={form.status} onChange={handleChange}>
            <option value="Pending">Pending</option>
            <option value="Completed">Completed</option>
          </select>
        </div>
      </div>

      <div className="grid-2">
        <div className="field-group">
          <label htmlFor="task-due-date">Due date</label>
          <input
            id="task-due-date"
            type="datetime-local"
            name="dueDate"
            value={form.dueDate}
            onChange={handleChange}
          />
        </div>
        <div className="field-group">
          <label htmlFor="task-reminder">Reminder</label>
          <input
            id="task-reminder"
            type="datetime-local"
            name="reminderAt"
            value={form.reminderAt}
            onChange={handleChange}
          />
        </div>
      </div>

      <div className="field-group">
        <label htmlFor="task-project">Project</label>
        <select id="task-project" name="project" value={form.project} onChange={handleChange}>
          <option value="">No Project</option>
          {projects.map((project) => (
            <option key={project._id} value={project._id}>
              {project.name}
            </option>
          ))}
        </select>
      </div>

      <div className="form-actions">
        <button className="primary-btn" type="submit">
          {editingTask ? "Save Changes" : "Add Task"}
        </button>
        {editingTask && (
          <button className="ghost-btn" type="button" onClick={onCancelEdit}>
            Cancel
          </button>
        )}
      </div>
    </form>
  );
};

export default TaskForm;
