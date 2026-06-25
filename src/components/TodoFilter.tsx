import React from 'react';
import './TodoFilter.css';
import { FilterType } from '../types/Todo';

interface TodoFilterProps {
  filter: FilterType;
  setFilter: (filter: FilterType) => void;
}

const TodoFilter: React.FC<TodoFilterProps> = ({ filter, setFilter }) => {
  const handleFilterClick = (filterType: FilterType) => {
    setFilter(filterType);
  };

  return (
    <div className="todo-filter">
      <button
        className={`filter-button ${filter === 'all' ? 'active' : ''}`}
        onClick={() => handleFilterClick('all')}
      >
        All
      </button>
      <button
        className={`filter-button ${filter === 'active' ? 'active' : ''}`}
        onClick={() => handleFilterClick('active')}
      >
        Active
      </button>
      <button
        className={`filter-button ${filter === 'completed' ? 'active' : ''}`}
        onClick={() => handleFilterClick('completed')}
      >
        Completed
      </button>
    </div>
  );
};

export default TodoFilter;
