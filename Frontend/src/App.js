import React, { useState, useEffect } from 'react';
import './App.css';
import TodoForm from './components/TodoForm';
import TodoList from './components/TodoList';
import FilterBar from './components/FilterBar';
import { todoAPI } from './services/api';

function App() {
  const [todos, setTodos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [editingTodo, setEditingTodo] = useState(null);
  const [filter, setFilter] = useState('all');

  // Load todos on component mount
  useEffect(() => {
    loadTodos();
  }, []);

  const loadTodos = async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await todoAPI.getAllTodos();
      setTodos(response.data);
    } catch (err) {
      setError('Failed to load todos. Please check if the backend server is running.');
      console.error('Error loading todos:', err);
    } finally {
      setLoading(false);
    }
  };

  const addTodo = async (todoData) => {
    try {
      const response = await todoAPI.createTodo(todoData);
      setTodos(prev => [response.data, ...prev]);
    } catch (err) {
      setError('Failed to add todo. Please try again.');
      console.error('Error adding todo:', err);
    }
  };

  const updateTodo = async (id, todoData) => {
    try {
      const response = await todoAPI.updateTodo(id, todoData);
      setTodos(prev => 
        prev.map(todo => 
          todo._id === id ? response.data : todo
        )
      );
      setEditingTodo(null);
    } catch (err) {
      setError('Failed to update todo. Please try again.');
      console.error('Error updating todo:', err);
    }
  };

  const deleteTodo = async (id) => {
    if (window.confirm('Are you sure you want to delete this todo?')) {
      try {
        await todoAPI.deleteTodo(id);
        setTodos(prev => prev.filter(todo => todo._id !== id));
      } catch (err) {
        setError('Failed to delete todo. Please try again.');
        console.error('Error deleting todo:', err);
      }
    }
  };

  const toggleTodo = async (id) => {
    try {
      const response = await todoAPI.toggleTodo(id);
      setTodos(prev => 
        prev.map(todo => 
          todo._id === id ? response.data : todo
        )
      );
    } catch (err) {
      setError('Failed to toggle todo. Please try again.');
      console.error('Error toggling todo:', err);
    }
  };

  const handleEdit = (todo) => {
    setEditingTodo(todo);
  };

  const handleCancelEdit = () => {
    setEditingTodo(null);
  };

  // Calculate todo counts for filter bar
  const todoCounts = {
    total: todos.length,
    pending: todos.filter(todo => !todo.completed).length,
    completed: todos.filter(todo => todo.completed).length,
    high: todos.filter(todo => todo.priority === 'high').length,
    medium: todos.filter(todo => todo.priority === 'medium').length,
    low: todos.filter(todo => todo.priority === 'low').length,
  };

  if (loading) {
    return (
      <div className="app">
        <div className="loading">
          <div className="spinner"></div>
          <p>Loading todos...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="app">
      <header className="app-header">
        <h1>📝 MERN TODO App</h1>
        <p>Organize your tasks efficiently</p>
      </header>

      <main className="app-main">
        {error && (
          <div className="error-banner">
            <p>{error}</p>
            <button onClick={() => setError(null)}>×</button>
          </div>
        )}

        <TodoForm
          onAddTodo={addTodo}
          editingTodo={editingTodo}
          onUpdateTodo={updateTodo}
          onCancelEdit={handleCancelEdit}
        />

        <FilterBar
          currentFilter={filter}
          onFilterChange={setFilter}
          todoCounts={todoCounts}
        />

        <TodoList
          todos={todos}
          onToggle={toggleTodo}
          onEdit={handleEdit}
          onDelete={deleteTodo}
          filter={filter}
        />
      </main>

      <footer className="app-footer">
        <p>Built with React, Express, and MongoDB</p>
      </footer>
    </div>
  );
}

export default App;
