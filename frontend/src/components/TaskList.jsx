import React from 'react';

const TaskList = ({ tasks, onEdit, onDelete }) => {
    if (tasks.length === 0) {
        return <div className="empty-state">No tasks available. Add one above!</div>;
    }

    return (
        <div className="task-list">
            {tasks.map((task) => (
                <div key={task.id} className="task-card">
                    <div className="task-content">
                        <h3 className="task-title">{task.title}</h3>
                        {task.description && <p className="task-desc">{task.description}</p>}
                    </div>
                    <div className="task-actions">
                        <button onClick={() => onEdit(task)} className="btn btn-outline btn-edit">Edit</button>
                        <button onClick={() => onDelete(task.id)} className="btn btn-outline btn-delete">Delete</button>
                    </div>
                </div>
            ))}
        </div>
    );
};

export default TaskList;
