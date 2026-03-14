const TaskFilters = ({ filters, setFilters, projects }) => {
  const handleChange = (event) => {
    setFilters((prev) => ({ ...prev, [event.target.name]: event.target.value }));
  };

  return (
    <section className="task-filters">
      <input
        name="search"
        value={filters.search}
        onChange={handleChange}
        placeholder="Search title or description"
      />

      <select name="priority" value={filters.priority} onChange={handleChange}>
        <option value="">All Priorities</option>
        <option value="Low">Low</option>
        <option value="Medium">Medium</option>
        <option value="High">High</option>
      </select>

      <select name="status" value={filters.status} onChange={handleChange}>
        <option value="">All Statuses</option>
        <option value="Pending">Pending</option>
        <option value="Completed">Completed</option>
      </select>

      <select name="project" value={filters.project} onChange={handleChange}>
        <option value="">All Projects</option>
        {projects.map((project) => (
          <option key={project._id} value={project._id}>
            {project.name}
          </option>
        ))}
      </select>

      <select name="sortBy" value={filters.sortBy} onChange={handleChange}>
        <option value="order">Manual Order</option>
        <option value="dueDate">Due Date</option>
        <option value="priority">Priority</option>
        <option value="completion">Completion</option>
        <option value="createdAt">Newest</option>
      </select>
    </section>
  );
};

export default TaskFilters;
