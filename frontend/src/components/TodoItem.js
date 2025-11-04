import React, { useState } from 'react';
import { Trash2, Edit2, Check, X, AlertCircle } from 'lucide-react';
import './TodoItem.css';

function TodoItem({ todo, onToggle, onUpdate, onDelete }) {
  const [isEditing, setIsEditing] = useState(false);
  const [editTitle, setEditTitle] = useState(todo.title);
  const [editDescription, setEditDescription] = useState(todo.description || '');
  const [editPriority, setEditPriority] = useState(todo.priority);

  const handleSave = () => {
    if (!editTitle.trim()) {
      return;
    }

    onUpdate(todo.id, {
      title: editTitle.trim(),
      description: editDescription.trim(),
      priority: editPriority
    });
    setIsEditing(false);
  };

  const handleCancel = () => {
    setEditTitle(todo.title);
    setEditDescription(todo.description || '');
    setEditPriority(todo.priority);
    setIsEditing(false);
  };

  const getPriorityLabel = (priority) => {
    const labels = {
      low: 'Scăzută',
      medium: 'Medie',
      high: 'Înaltă'
    };
    return labels[priority] || priority;
  };

  if (isEditing) {
    return (
      <div className="todo-item editing">
        <div className="edit-form">
          <input
            type="text"
            value={editTitle}
            onChange={(e) => setEditTitle(e.target.value)}
            className="edit-input"
            placeholder="Titlu sarcină"
            autoFocus
          />
          <textarea
            value={editDescription}
            onChange={(e) => setEditDescription(e.target.value)}
            className="edit-textarea"
            placeholder="Descriere (opțional)"
            rows={2}
          />
          <div className="edit-actions">
            <select
              value={editPriority}
              onChange={(e) => setEditPriority(e.target.value)}
              className="edit-priority"
            >
              <option value="low">Scăzută</option>
              <option value="medium">Medie</option>
              <option value="high">Înaltă</option>
            </select>
            <div className="edit-buttons">
              <button onClick={handleSave} className="save-btn" title="Salvează">
                <Check size={18} />
              </button>
              <button onClick={handleCancel} className="cancel-btn" title="Anulează">
                <X size={18} />
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={`todo-item ${todo.completed ? 'completed' : ''} priority-${todo.priority}`}>
      <div className="todo-checkbox-wrapper">
        <input
          type="checkbox"
          checked={todo.completed}
          onChange={() => onToggle(todo.id)}
          className="todo-checkbox"
          id={`todo-${todo.id}`}
        />
        <label htmlFor={`todo-${todo.id}`} className="checkbox-label"></label>
      </div>

      <div className="todo-content">
        <div className="todo-header">
          <h3 className="todo-title">{todo.title}</h3>
          <span className={`priority-badge priority-${todo.priority}`}>
            {todo.priority === 'high' && <AlertCircle size={14} />}
            {getPriorityLabel(todo.priority)}
          </span>
        </div>
        {todo.description && (
          <p className="todo-description">{todo.description}</p>
        )}
        <div className="todo-meta">
          <span className="todo-date">
            {new Date(todo.created_at).toLocaleDateString('ro-RO', {
              day: 'numeric',
              month: 'short',
              year: 'numeric'
            })}
          </span>
        </div>
      </div>

      <div className="todo-actions">
        <button
          onClick={() => setIsEditing(true)}
          className="action-btn edit-btn"
          title="Editează"
        >
          <Edit2 size={18} />
        </button>
        <button
          onClick={() => onDelete(todo.id)}
          className="action-btn delete-btn"
          title="Șterge"
        >
          <Trash2 size={18} />
        </button>
      </div>
    </div>
  );
}

export default TodoItem;
