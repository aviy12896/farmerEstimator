import React, { useState, useEffect } from 'react';
import { getTasks, createTask, updateTask, deleteTask } from './services/api';
import TaskForm from './components/TaskForm';
import TaskList from './components/TaskList';
import './App.css';

const App = () => {
  const [tasks, setTasks] = useState([]);
  const [currentTask, setCurrentTask] = useState(null);
  const [loading, setLoading] = useState(true);

  const fetchTasks = async () => {
    try {
      const response = await getTasks();
      setTasks(response.data);
    } catch (error) {
      console.error('Error fetching tasks', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  const handleSaveTask = async (task) => {
    try {
      if (currentTask) {
        await updateTask(currentTask.id, task);
      } else {
        await createTask(task);
      }
      setCurrentTask(null);
      fetchTasks();
    } catch (error) {
      console.error('Error saving task', error);
    }
  };

  const handleEditTask = (task) => {
    setCurrentTask(task);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleDeleteTask = async (id) => {
    if (window.confirm("Are you sure you want to delete this task?")) {
      try {
        await deleteTask(id);
        if (currentTask && currentTask.id === id) {
          setCurrentTask(null);
        }
        fetchTasks();
      } catch (error) {
        console.error('Error deleting task', error);
      }
    }
  };

  return (
    <div className="app-container">
      <header className="app-header">
        <h1>Task Manager</h1>
        <p className="app-subtitle">Organize your workflow efficiently</p>
      </header>
      <main className="app-main">
        <section className="form-section">
          <TaskForm
            currentTask={currentTask}
            onSave={handleSaveTask}
            onCancel={() => setCurrentTask(null)}
          />
        </section>
        <section className="list-section">
          <h2>Your Tasks</h2>
          {loading ? (
            <div className="loader">Loading tasks...</div>
          ) : (
            <TaskList
              tasks={tasks}
              onEdit={handleEditTask}
              onDelete={handleDeleteTask}
            />
          )}
        </section>
      </main>
    </div>
  );
};

export default App;
