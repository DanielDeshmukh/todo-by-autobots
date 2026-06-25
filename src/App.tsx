import React from 'react';
import './App.css';
import TodoInput from './components/TodoInput';
import TodoFilter from './components/TodoFilter';
import RemainingCount from './components/RemainingCount';
import { useTodos } from './hooks/useTodos';
import TodoItem from './components/TodoItem';

function App() {
  const { todos, filter, setFilter, addTodo, toggleTodo, deleteTodo, remainingCount } = useTodos();

  // Filter todos based on current filter
  const filteredTodos = todos.filter(todo => {
    if (filter === 'active') return !todo.completed;
    if (filter === 'completed') return todo.completed;
    return true; // 'all'
  });

  return (
    <div className="App">
      <header className="App-header">
        <h1>Todo List</h1>
      </header>
      
      <main className="App-main">
        <div className="TodoContainer">
          <TodoInput onAddTodo={addTodo} />
          
          <div className="TodoListHeader">
            <RemainingCount count={remainingCount} />
            <TodoFilter filter={filter} setFilter={setFilter} />
          </div>
          
          <ul className="TodoList">
            {filteredTodos.length === 0 ? (
              <li className="TodoList-empty">
                {filter === 'all' ? 'No todos yet. Add one to get started!' :
                 filter === 'active' ? 'No active todos.' :
                 'No completed todos.'}
              </li>
            ) : (
              filteredTodos.map(todo => (
                <TodoItem
                  key={todo.id}
                  todo={todo}
                  onToggle={toggleTodo}
                  onDelete={deleteTodo}
                />
              ))
            )}
          </ul>
        </div>
      </main>
      
      <footer className="App-footer">
        <p>Created with React, TypeScript & Vite</p>
      </footer>
    </div>
  );
}

export default App;
