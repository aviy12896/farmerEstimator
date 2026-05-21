import React, { useState, useEffect } from 'react';

const TaskForm = ({ currentTask, onSave, onCancel }) => {
    const [task, setTask] = useState({ title: '', description: '' });

    useEffect(() => {
        if (currentTask) {
            setTask(currentTask);
        } else {
            setTask({ title: '', description: '' });
        }
    }, [currentTask]);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setTask((prev) => ({ ...prev, [name]: value }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!task.title.trim()) return;
        onSave(task);
        setTask({ title: '', description: '' });
    };

    return (
        <div className="task-form-container">
            <h2>{currentTask ? 'Edit Task' : 'Add New Task'}</h2>
            <form onSubmit={handleSubmit} className="task-form">
                <div className="form-group">
                    <label>Title</label>
                    <input
                        type="text"
                        name="title"
                        value={task.title}
                        onChange={handleChange}
                        placeholder="E.g., Buy groceries"
                        required
                        className="form-input"
                    />
                </div>
                <div className="form-group">
                    <label>Description</label>
                    <textarea
                        name="description"
                        value={task.description}
                        onChange={handleChange}
                        placeholder="Details about the task..."
                        className="form-input textarea"
                    />
                </div>
                <div className="form-actions">
                    <button type="submit" className="btn btn-primary">
                        {currentTask ? 'Update Task' : 'Add Task'}
                    </button>
                    {currentTask && (
                        <button type="button" onClick={onCancel} className="btn btn-secondary">
                            Cancel
                        </button>
                    )}
                </div>
            </form>
        </div>
    );
};

export default TaskForm;
