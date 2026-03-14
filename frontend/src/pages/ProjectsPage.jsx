import { useEffect, useState } from "react";
import {
  createProjectRequest,
  deleteProjectRequest,
  fetchProjectsRequest,
} from "../services/projectService";

const ProjectsPage = () => {
  const [projects, setProjects] = useState([]);
  const [form, setForm] = useState({ name: "", description: "", color: "#2f855a" });

  const loadProjects = async () => {
    const response = await fetchProjectsRequest();
    setProjects(response.projects || []);
  };

  useEffect(() => {
    loadProjects();
  }, []);

  const onCreate = async (event) => {
    event.preventDefault();
    await createProjectRequest(form);
    setForm({ name: "", description: "", color: "#2f855a" });
    await loadProjects();
  };

  const onDelete = async (projectId) => {
    await deleteProjectRequest(projectId);
    await loadProjects();
  };

  return (
    <div className="projects-layout">
      <form className="project-form" onSubmit={onCreate}>
        <h3>Create Project</h3>
        <input
          placeholder="Project name"
          value={form.name}
          onChange={(event) => setForm((prev) => ({ ...prev, name: event.target.value }))}
          required
        />
        <textarea
          rows={3}
          placeholder="Description"
          value={form.description}
          onChange={(event) => setForm((prev) => ({ ...prev, description: event.target.value }))}
        />
        <input
          type="color"
          value={form.color}
          onChange={(event) => setForm((prev) => ({ ...prev, color: event.target.value }))}
        />
        <button className="primary-btn" type="submit">
          Add Project
        </button>
      </form>

      <section className="project-list">
        <h3>Project Categories</h3>
        {projects.length === 0 && <p className="muted">No projects yet.</p>}
        {projects.map((project) => (
          <article key={project._id} className="project-card">
            <div className="project-badge" style={{ background: project.color }} />
            <div>
              <h4>{project.name}</h4>
              <p>{project.description || "No description"}</p>
            </div>
            <button className="danger-btn" type="button" onClick={() => onDelete(project._id)}>
              Delete
            </button>
          </article>
        ))}
      </section>
    </div>
  );
};

export default ProjectsPage;
