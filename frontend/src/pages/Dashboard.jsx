import React, { useEffect, useState } from 'react';
import TaskCard from '../components/TaskCard.jsx';
import { useAuth } from '../context/AuthContext.jsx';
import { createTask, deleteTask, fetchTasks, getApiError, updateTask } from '../services/api.js';

const emptyForm = {
  title: '',
  description: '',
  status: 'todo'
};

const Dashboard = () => {
  const { user } = useAuth();
  const [tasks, setTasks] = useState([]);
  const [editingTask, setEditingTask] = useState(null);
  const [form, setForm] = useState(emptyForm);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);

  const loadTasks = async () => {
    setLoading(true);
    setError('');

    try {
      const response = await fetchTasks();
      setTasks(response.data.tasks);
    } catch (apiError) {
      setError(getApiError(apiError));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadTasks();
  }, []);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
  };

  const startEdit = (task) => {
    setEditingTask(task);
    setForm({
      title: task.title || '',
      description: task.description || '',
      status: task.status || 'todo'
    });
  };

  const cancelEdit = () => {
    setEditingTask(null);
    setForm(emptyForm);
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setSubmitting(true);
    setError('');
    setMessage('');

    try {
      const payload = { ...form };

      if (editingTask) {
        const response = await updateTask(editingTask._id, payload);
        setTasks((current) =>
          current.map((task) => (task._id === editingTask._id ? response.data.task : task))
        );
        cancelEdit();
        setMessage('Task updated successfully');
      } else {
        const response = await createTask(payload);
        setTasks((current) => [response.data.task, ...current]);
        setForm(emptyForm);
        setMessage('Task added successfully');
      }
    } catch (apiError) {
      setError(getApiError(apiError));
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (id) => {
    setError('');
    setMessage('');

    try {
      await deleteTask(id);
      setTasks((current) => current.filter((task) => task._id !== id));
      setMessage('Task deleted successfully');
    } catch (apiError) {
      setError(getApiError(apiError));
    }
  };

  return (
    <section className="dashboard">
      <div className="dashboard-header">
        <div>
          <p className="eyebrow">Protected dashboard</p>
          <h1>{user?.name ? `${user.name}'s tasks` : 'Your tasks'}</h1>
        </div>
        <span className="user-summary">{user?.email}</span>
      </div>
      {message ? <div className="alert success">{message}</div> : null}
      {error ? <div className="alert error">{error}</div> : null}
      <div className="dashboard-grid">
        <section className="panel">
          <h2>{editingTask ? 'Edit task' : 'Add task'}</h2>
          <form className="task-form" onSubmit={handleSubmit}>
            <div className="form-row">
              <label htmlFor="title">Title</label>
              <input
                id="title"
                name="title"
                onChange={handleChange}
                placeholder="Ship authentication"
                required
                type="text"
                value={form.title}
              />
            </div>
            <div className="form-row">
              <label htmlFor="description">Description</label>
              <textarea
                id="description"
                name="description"
                onChange={handleChange}
                placeholder="Add a short note"
                rows="3"
                value={form.description}
              />
            </div>
            <div className="form-grid">
              <div className="form-row">
                <label htmlFor="status">Status</label>
                <select id="status" name="status" onChange={handleChange} value={form.status}>
                  <option value="todo">Todo</option>
                  <option value="in-progress">In progress</option>
                  <option value="done">Done</option>
                </select>
              </div>
            </div>
            <div className="form-actions">
              <button className="button primary" disabled={submitting} type="submit">
                {submitting ? 'Saving...' : editingTask ? 'Update task' : 'Add task'}
              </button>
              {editingTask ? (
                <button className="button secondary" onClick={cancelEdit} type="button">
                  Cancel
                </button>
              ) : null}
            </div>
          </form>
        </section>
        <section className="panel">
          <h2>Task list</h2>
          {loading ? (
            <div className="status-card">Loading tasks...</div>
          ) : tasks.length ? (
            <div className="task-list">
              {tasks.map((task) => (
                <TaskCard key={task._id} onDelete={handleDelete} onEdit={startEdit} task={task} />
              ))}
            </div>
          ) : (
            <div className="empty-state">No tasks yet.</div>
          )}
        </section>
      </div>
    </section>
  );
};

export default Dashboard;
