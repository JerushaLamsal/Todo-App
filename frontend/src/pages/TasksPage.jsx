import { useEffect, useMemo, useState } from "react";
import { DragDropContext, Draggable, Droppable } from "@hello-pangea/dnd";
import TaskCard from "../components/tasks/TaskCard";
import TaskFilters from "../components/tasks/TaskFilters";
import TaskForm from "../components/tasks/TaskForm";
import { useTasks } from "../context/TaskContext";

const defaultFilters = {
  search: "",
  priority: "",
  status: "",
  project: "",
  sortBy: "order",
};

const TasksPage = () => {
  const {
    tasks,
    projects,
    fetchTasks,
    fetchProjects,
    createTask,
    updateTask,
    updateTaskStatus,
    deleteTask,
    reorderTasks,
    loadingTasks,
  } = useTasks();

  const [filters, setFilters] = useState(defaultFilters);
  const [editingTask, setEditingTask] = useState(null);

  useEffect(() => {
    fetchProjects();
    fetchTasks(defaultFilters);
  }, []);

  useEffect(() => {
    const timeout = setTimeout(() => {
      fetchTasks(filters);
    }, 300);

    return () => clearTimeout(timeout);
  }, [filters]);

  const orderedTasks = useMemo(() => tasks, [tasks]);

  const onSubmitTask = async (payload) => {
    if (editingTask) {
      await updateTask(editingTask._id, payload);
      setEditingTask(null);
    } else {
      await createTask(payload);
    }
  };

  const onToggleStatus = async (task) => {
    const next = task.status === "Completed" ? "Pending" : "Completed";
    await updateTaskStatus(task._id, next);
  };

  const onDragEnd = async (result) => {
    if (!result.destination) {
      return;
    }

    const reordered = Array.from(orderedTasks);
    const [moved] = reordered.splice(result.source.index, 1);
    reordered.splice(result.destination.index, 0, moved);

    await reorderTasks(reordered.map((item) => item._id));
  };

  return (
    <div className="tasks-layout">
      <TaskForm
        projects={projects}
        onSubmit={onSubmitTask}
        editingTask={editingTask}
        onCancelEdit={() => setEditingTask(null)}
      />

      <div className="tasks-board">
        <TaskFilters filters={filters} setFilters={setFilters} projects={projects} />

        {loadingTasks ? (
          <div className="page-center">Loading tasks...</div>
        ) : (
          <DragDropContext onDragEnd={onDragEnd}>
            <Droppable droppableId="tasks-list">
              {(provided) => (
                <div ref={provided.innerRef} {...provided.droppableProps} className="task-list">
                  {orderedTasks.map((task, index) => (
                    <Draggable key={task._id} draggableId={task._id} index={index}>
                      {(dragProvided) => (
                        <div
                          ref={dragProvided.innerRef}
                          {...dragProvided.draggableProps}
                          {...dragProvided.dragHandleProps}
                        >
                          <TaskCard
                            task={task}
                            onToggle={onToggleStatus}
                            onEdit={setEditingTask}
                            onDelete={deleteTask}
                          />
                        </div>
                      )}
                    </Draggable>
                  ))}
                  {provided.placeholder}
                </div>
              )}
            </Droppable>
          </DragDropContext>
        )}
      </div>
    </div>
  );
};

export default TasksPage;
