import React from 'react';
import TodoItem from './TodoItem';
import { ListTodo } from 'lucide-react';
import './TodoList.css';

function TodoList({ todos, onToggleTodo, onUpdateTodo, onDeleteTodo }) {
  if (todos.length === 0) {
    return (
      <div className="empty-state">
        <ListTodo size={64} className="empty-icon" />
        <h3>Nicio sarcină încă</h3>
        <p>Adaugă prima ta sarcină pentru a începe!</p>
      </div>
    );
  }

  const activeTodos = todos.filter(todo => !todo.completed);
  const completedTodos = todos.filter(todo => todo.completed);

  return (
    <div className="todo-list-container">
      {activeTodos.length > 0 && (
        <div className="todo-section">
          <h2 className="section-title">
            Sarcini Active ({activeTodos.length})
          </h2>
          <div className="todo-list">
            {activeTodos.map(todo => (
              <TodoItem
                key={todo.id}
                todo={todo}
                onToggle={onToggleTodo}
                onUpdate={onUpdateTodo}
                onDelete={onDeleteTodo}
              />
            ))}
          </div>
        </div>
      )}

      {completedTodos.length > 0 && (
        <div className="todo-section">
          <h2 className="section-title completed-section">
            Completate ({completedTodos.length})
          </h2>
          <div className="todo-list">
            {completedTodos.map(todo => (
              <TodoItem
                key={todo.id}
                todo={todo}
                onToggle={onToggleTodo}
                onUpdate={onUpdateTodo}
                onDelete={onDeleteTodo}
              />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

export default TodoList;
