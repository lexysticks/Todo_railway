import React, { useState, useEffect } from "react";
import { getTasks } from "../../service/taskservice";
import { deleteTask } from "../../service/taskservice";
import { updateTask } from "../../service/taskservice";
import { createTask } from "../../service/taskservice";
import "./index.css"; 

const TaskManager = () => {
  const [tasks, setTasks] = useState([]);
  const [form, setForm] = useState({ name: "", description: "" });
  const [editingId, setEditingId] = useState(null);

  useEffect(() => {
    fetchTasks();
  }, []);

  const fetchTasks = async () => {
    const data = await getTasks();
    setTasks(data);
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.name || !form.description) return;

    if (editingId) {
      await updateTask(editingId, form);
      setEditingId(null);
    } else {
      await createTask(form);
    }
    setForm({ name: "", description: "" });
    fetchTasks();
  };

  const handleEdit = (task) => {
    setForm({ name: task.name, description: task.description });
    setEditingId(task.id);
  };

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this task?")) {
      await deleteTask(id);
      fetchTasks();
    }
  };

  return (
    <div className="container">
      <h1 className="title">Task Manager</h1>

      <form className="task-form" onSubmit={handleSubmit}>
        <input
          type="text"
          name="name"
          placeholder="Task Name"
          value={form.name}
          onChange={handleChange}
          className="input-field"
          required
        />
        <input
          type="text"
          name="description"
          placeholder="Task Description"
          value={form.description}
          onChange={handleChange}
          className="input-field"
          required
        />
        <button type="submit" className="btn-submit">
          {editingId ? "Update Task" : "Add Task"}
        </button>
      </form>

      <ul className="task-list">
        {tasks.map((task) => (
          <li key={task.id} className="task-item">
            <div>
              <strong>{task.name}</strong>: {task.description}
            </div>
            <div>
              <button className="btn-edit" onClick={() => handleEdit(task)}>
                Edit
              </button>
              <button className="btn-delete" onClick={() => handleDelete(task.id)}>
                Delete
              </button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default TaskManager;
