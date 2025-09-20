import React from 'react';
import './TodoItem.css';

const TodoItem = ({ todo, onToggle, onEdit, onDelete }) => {
  const formatDate = (dateString) => {
    if (!dateString) return null;
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  const getPriorityClass = (priority) => {
    switch (priority) {
      case 'high': return 'priority-high';
      case 'medium': return 'priority-medium';
      case 'low': return 'priority-low';
      default: return 'priority-medium';
    }
  };

  const isOverdue = (dueDate) => {
    if (!dueDate) return false;
    return new Date(dueDate) < new Date() && !todo.completed;
  };

  return (
    <div className={`todo-item ${todo.completed ? 'completed' : ''} ${getPriorityClass(todo.priority)}`}>
      <div className="todo-content">
        <div className="todo-header">
          <h3 className="todo-title">{todo.title}</h3>
          <div className="todo-meta">
            <span className={`priority-badge ${getPriorityClass(todo.priority)}`}>
              {todo.priority}
            </span>
            {todo.dueDate && (
              <span className={`due-date ${isOverdue(todo.dueDate) ? 'overdue' : ''}`}>
                {formatDate(todo.dueDate)}
              </span>
            )}
          </div>
        </div>
        
        {todo.description && (
          <p className="todo-description">{todo.description}</p>
        )}
        
        <div className="todo-actions">
          <button
            onClick={() => onToggle(todo._id)}
            className={`btn btn-toggle ${todo.completed ? 'completed' : ''}`}
            title={todo.completed ? 'Mark as incomplete' : 'Mark as complete'}
          >
            {todo.completed ? '✓' : '○'}
          </button>
          
          <button
            onClick={() => onEdit(todo)}
            className="btn btn-edit"
            title="Edit todo"
          >
            ✏️
          </button>
          
          <button
            onClick={() => onDelete(todo._id)}
            className="btn btn-delete"
            title="Delete todo"
          >
            🗑️
          </button>
        </div>
      </div>
    </div>
  );
};

export default TodoItem;
