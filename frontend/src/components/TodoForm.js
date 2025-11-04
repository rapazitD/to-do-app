import React, { useState } from 'react';
import { Plus } from 'lucide-react';
import './TodoForm.css';

function TodoForm({ onAddTodo }) {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [priority, setPriority] = useState('medium');
  const [showDescription, setShowDescription] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!title.trim()) {
      return;
    }

    onAddTodo({
      title: title.trim(),
      description: description.trim(),
      priority
    });

    // Reset form
    setTitle('');
    setDescription('');
    setPriority('medium');
    setShowDescription(false);
  };

  return (
    <div className="todo-form-container">
      <form onSubmit={handleSubmit} className="todo-form">
        <div className="form-main">
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Adaugă o sarcină nouă..."
            className="todo-input"
            maxLength={255}
          />
          
          <select
            value={priority}
            onChange={(e) => setPriority(e.target.value)}
            className="priority-select"
          >
            <option value="low">Scăzută</option>
            <option value="medium">Medie</option>
            <option value="high">Înaltă</option>
          </select>

          <button type="submit" className="add-button" disabled={!title.trim()}>
            <Plus size={20} />
            <span>Adaugă</span>
          </button>
        </div>

        <div className="form-actions">
          <button
            type="button"
            onClick={() => setShowDescription(!showDescription)}
            className="toggle-description"
          >
            {showDescription ? 'Ascunde descrierea' : 'Adaugă descriere'}
          </button>
        </div>

        {showDescription && (
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Adaugă o descriere detaliată (opțional)..."
            className="description-input"
            rows={3}
          />
        )}
      </form>
    </div>
  );
}

export default TodoForm;
