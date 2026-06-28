import { useState } from "react";
import { useTasks } from "./hooks/useTasks";
import TaskCard from "./components/TaskCard";
import TaskForm from "./components/TaskForm";
import Filters from "./components/Filters";
import Modal from "./components/Modal";
import "./App.css";

export default function App() {
  const [filters, setFilters] = useState({ search: "", status: "all", priority: "all" });
  const [showCreate, setShowCreate] = useState(false);
  const [editTask, setEditTask] = useState(null);
  const [deleteConfirm, setDeleteConfirm] = useState(null);

  const { tasks, loading, error, createTask, updateTask, deleteTask, updateStatus } = useTasks(filters);

  const handleCreate = async (data) => {
    await createTask(data);
    setShowCreate(false);
  };

  const handleEdit = async (data) => {
    await updateTask(editTask._id, data);
    setEditTask(null);
  };

  const handleDelete = async () => {
    await deleteTask(deleteConfirm);
    setDeleteConfirm(null);
  };

  const stats = {
    total: tasks.length,
    todo: tasks.filter((t) => t.status === "todo").length,
    inProgress: tasks.filter((t) => t.status === "in-progress").length,
    done: tasks.filter((t) => t.status === "done").length,
  };

  return (
    <div className="app">
      <header className="app-header">
        <div className="header-inner">
          <div className="brand">
            <span className="brand-icon">✦</span>
            <h1>TaskFlow</h1>
          </div>
          <button className="btn btn-primary" onClick={() => setShowCreate(true)}>
            + New Task
          </button>
        </div>
      </header>

      <main className="app-main">
        <div className="stats-bar">
          <div className="stat">
            <span className="stat-num">{stats.total}</span>
            <span className="stat-label">Total</span>
          </div>
          <div className="stat">
            <span className="stat-num stat-todo">{stats.todo}</span>
            <span className="stat-label">To Do</span>
          </div>
          <div className="stat">
            <span className="stat-num stat-progress">{stats.inProgress}</span>
            <span className="stat-label">In Progress</span>
          </div>
          <div className="stat">
            <span className="stat-num stat-done">{stats.done}</span>
            <span className="stat-label">Done</span>
          </div>
        </div>

        <Filters filters={filters} onChange={setFilters} />

        {error && <div className="error-banner">{error}</div>}

        {loading ? (
          <div className="loading">
            <div className="spinner" />
            <p>Loading tasks…</p>
          </div>
        ) : tasks.length === 0 ? (
          <div className="empty-state">
            <div className="empty-icon">📋</div>
            <h2>No tasks yet</h2>
            <p>Create your first task to get started</p>
            <button className="btn btn-primary" onClick={() => setShowCreate(true)}>
              + New Task
            </button>
          </div>
        ) : (
          <div className="task-grid">
            {tasks.map((task) => (
              <TaskCard
                key={task._id}
                task={task}
                onEdit={setEditTask}
                onDelete={setDeleteConfirm}
                onStatusChange={updateStatus}
              />
            ))}
          </div>
        )}
      </main>

      {showCreate && (
        <Modal title="New Task" onClose={() => setShowCreate(false)}>
          <TaskForm onSubmit={handleCreate} onCancel={() => setShowCreate(false)} />
        </Modal>
      )}

      {editTask && (
        <Modal title="Edit Task" onClose={() => setEditTask(null)}>
          <TaskForm onSubmit={handleEdit} onCancel={() => setEditTask(null)} initial={editTask} />
        </Modal>
      )}

      {deleteConfirm && (
        <Modal title="Delete Task" onClose={() => setDeleteConfirm(null)}>
          <div className="confirm-delete">
            <p>Are you sure you want to delete this task? This cannot be undone.</p>
            <div className="form-actions">
              <button className="btn btn-ghost" onClick={() => setDeleteConfirm(null)}>Cancel</button>
              <button className="btn btn-danger" onClick={handleDelete}>Delete</button>
            </div>
          </div>
        </Modal>
      )}
    </div>
  );
}
