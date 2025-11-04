import React, { useState, useEffect } from 'react';
import './App.css';
import TodoForm from './components/TodoForm';
import TodoList from './components/TodoList';
import TodoStats from './components/TodoStats';
import { getTodos, createTodo, updateTodo, deleteTodo, toggleTodo } from './services/api';
import { CheckCircle2 } from 'lucide-react';

function App() {
  const [todos, setTodos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Fetch todos on component mount
  useEffect(() => {
    fetchTodos();
  }, []);

  const fetchTodos = async () => {
    try {
      setLoading(true);
      const data = await getTodos();
      setTodos(data);
      setError(null);
    } catch (err) {
      setError('Nu s-au putut încărca sarcinile. Verifică dacă serverul rulează.');
      console.error('Error fetching todos:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleAddTodo = async (todoData) => {
    try {
      const newTodo = await createTodo(todoData);
      setTodos([newTodo, ...todos]);
      setError(null);
    } catch (err) {
      setError('Nu s-a putut adăuga sarcina.');
      console.error('Error adding todo:', err);
    }
  };

  const handleToggleTodo = async (id) => {
    try {
      const updatedTodo = await toggleTodo(id);
      setTodos(todos.map(todo => 
        todo.id === id ? updatedTodo : todo
      ));
      setError(null);
    } catch (err) {
      setError('Nu s-a putut actualiza sarcina.');
      console.error('Error toggling todo:', err);
    }
  };

  const handleUpdateTodo = async (id, updates) => {
    try {
      const updatedTodo = await updateTodo(id, updates);
      setTodos(todos.map(todo => 
        todo.id === id ? updatedTodo : todo
      ));
      setError(null);
    } catch (err) {
      setError('Nu s-a putut actualiza sarcina.');
      console.error('Error updating todo:', err);
    }
  };

  const handleDeleteTodo = async (id) => {
    try {
      await deleteTodo(id);
      setTodos(todos.filter(todo => todo.id !== id));
      setError(null);
    } catch (err) {
      setError('Nu s-a putut șterge sarcina.');
      console.error('Error deleting todo:', err);
    }
  };

  return (
    <div className="App">
      <div className="container">
        <header className="app-header">
          <div className="header-content">
            <CheckCircle2 size={40} className="header-icon" />
            <h1>Lista Mea de Sarcini</h1>
          </div>
          <p className="header-subtitle">Organizează-ți ziua eficient</p>
        </header>

        {error && (
          <div className="error-message">
            {error}
          </div>
        )}

        <TodoStats todos={todos} />
        
        <TodoForm onAddTodo={handleAddTodo} />

        {loading ? (
          <div className="loading">
            <div className="spinner"></div>
            <p>Se încarcă sarcinile...</p>
          </div>
        ) : (
          <TodoList
            todos={todos}
            onToggleTodo={handleToggleTodo}
            onUpdateTodo={handleUpdateTodo}
            onDeleteTodo={handleDeleteTodo}
          />
        )}
      </div>
    </div>
  );
}

export default App;
