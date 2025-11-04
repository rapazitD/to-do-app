import React from 'react';
import { CheckCircle, Circle, TrendingUp } from 'lucide-react';
import './TodoStats.css';

function TodoStats({ todos }) {
  const totalTodos = todos.length;
  const completedTodos = todos.filter(todo => todo.completed).length;
  const activeTodos = totalTodos - completedTodos;
  const completionRate = totalTodos > 0 ? Math.round((completedTodos / totalTodos) * 100) : 0;

  return (
    <div className="stats-container">
      <div className="stat-card">
        <div className="stat-icon total">
          <TrendingUp size={24} />
        </div>
        <div className="stat-content">
          <div className="stat-value">{totalTodos}</div>
          <div className="stat-label">Total Sarcini</div>
        </div>
      </div>

      <div className="stat-card">
        <div className="stat-icon active">
          <Circle size={24} />
        </div>
        <div className="stat-content">
          <div className="stat-value">{activeTodos}</div>
          <div className="stat-label">Active</div>
        </div>
      </div>

      <div className="stat-card">
        <div className="stat-icon completed">
          <CheckCircle size={24} />
        </div>
        <div className="stat-content">
          <div className="stat-value">{completedTodos}</div>
          <div className="stat-label">Completate</div>
        </div>
      </div>

      <div className="stat-card">
        <div className="stat-content full-width">
          <div className="stat-value">{completionRate}%</div>
          <div className="stat-label">Rata de Completare</div>
          <div className="progress-bar">
            <div 
              className="progress-fill" 
              style={{ width: `${completionRate}%` }}
            ></div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default TodoStats;
