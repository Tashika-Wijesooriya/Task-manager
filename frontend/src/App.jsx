import React, { useState, useEffect, useCallback } from "react";
import TaskList from "./components/TaskList";
import TaskForm from "./components/TaskForm";
import SearchBar from "./components/SearchBar";
import Pagination from "./components/Pagination";
import Loader from "./components/Loader";
import {
  getTasks,
  createTask,
  updateTask,
  deleteTask,
} from "./api/taskService";
import ErrorBoundary from "./components/ErrorBoundary";
import ConfirmModal from "./components/ConfirmModal";

const App = () => {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [search, setSearch] = useState("");
  const [editingTask, setEditingTask] = useState(null);
  const [confirmModal, setConfirmModal] = useState({
    open: false,
    taskId: null,
  });

  // Fetch tasks
  const fetchTasks = useCallback(
    async (customSearch = search, customPage = page) => {
      try {
        setLoading(true);
        const res = await getTasks({ page: customPage, search: customSearch });
        setTasks(res.data);
        setTotalPages(res.meta?.totalPages || 1);
        setError("");
      } catch (err) {
        setError(
          err.response?.data?.message || err.message || "Failed to fetch tasks",
        );
      } finally {
        setLoading(false);
      }
    },
    [page, search],
  );

  useEffect(() => {
    fetchTasks();
  }, [fetchTasks]);

  // Add new task
  const handleAddTask = async (data) => {
    try {
      setLoading(true);
      const task = await createTask(data); // get backend _id
      setTasks((prev) => [task, ...prev]);
      setPage(1);
    } catch (err) {
      setError(err.response?.data?.message || err.message);
    } finally {
      setLoading(false);
    }
  };

  // Update task
  const handleUpdateTask = async (id, data) => {
    const previous = [...tasks];
    setTasks((prev) =>
      prev.map((task) => (task._id === id ? { ...task, ...data } : task)),
    );
    try {
      const updated = await updateTask(id, data);
      setTasks((prev) =>
        prev.map((task) => (task._id === id ? updated : task)),
      );
      setEditingTask(null);
    } catch (err) {
      setError(err.response?.data?.message || err.message);
      setTasks(previous);
    }
  };

  // Open confirm delete modal
  const handleDeleteTask = (id) => {
    setConfirmModal({ open: true, taskId: id });
  };

  // Confirm deletion
  const confirmDelete = async () => {
    const id = confirmModal.taskId;
    if (!id) return;

    setConfirmModal({ open: false, taskId: null });
    const previous = [...tasks];

    // Optimistic UI
    setTasks((prev) => prev.filter((task) => task._id !== id));

    try {
      await deleteTask(id);
    } catch (err) {
      setError(err.response?.data?.message || err.message);
      setTasks(previous); // rollback if failed
    }
  };

  // Toggle task complete/incomplete
  const handleToggleComplete = async (task) => {
    handleUpdateTask(task._id, { completed: !task.completed });
  };

  // Search handler
  const handleSearch = (value) => {
    setPage(1);
    setSearch(value);
  };

  return (
    <ErrorBoundary>
      <div className="container">
        <h1>Task Manager</h1>

        <TaskForm
          onSubmit={
            editingTask
              ? (data) => handleUpdateTask(editingTask._id, data)
              : handleAddTask
          }
          editingTask={editingTask}
          cancelEdit={() => setEditingTask(null)}
        />

        <div className="search-section">
          <SearchBar onSearch={handleSearch} />
          {/* View All button removed as requested */}
        </div>

        {loading ? (
          <Loader />
        ) : error ? (
          <p className="error" role="alert">
            {error}
          </p>
        ) : (
          <>
            <TaskList
              tasks={tasks}
              onEdit={setEditingTask}
              onDelete={handleDeleteTask}
              onToggle={handleToggleComplete}
            />
            <Pagination page={page} totalPages={totalPages} setPage={setPage} />
          </>
        )}

        {confirmModal.open && (
          <ConfirmModal
            message="Are you sure you want to delete this task?"
            onConfirm={confirmDelete}
            onCancel={() => setConfirmModal({ open: false, taskId: null })}
          />
        )}
      </div>
    </ErrorBoundary>
  );
};

export default App;
