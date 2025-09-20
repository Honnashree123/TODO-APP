import React from 'react';
import './FilterBar.css';

const FilterBar = ({ currentFilter, onFilterChange, todoCounts }) => {
  const filters = [
    { key: 'all', label: 'All', count: todoCounts.total },
    { key: 'pending', label: 'Pending', count: todoCounts.pending },
    { key: 'completed', label: 'Completed', count: todoCounts.completed },
    { key: 'high', label: 'High Priority', count: todoCounts.high },
    { key: 'medium', label: 'Medium Priority', count: todoCounts.medium },
    { key: 'low', label: 'Low Priority', count: todoCounts.low },
  ];

  return (
    <div className="filter-bar">
      <div className="filter-tabs">
        {filters.map(filter => (
          <button
            key={filter.key}
            className={`filter-tab ${currentFilter === filter.key ? 'active' : ''}`}
            onClick={() => onFilterChange(filter.key)}
          >
            {filter.label}
            <span className="filter-count">({filter.count})</span>
          </button>
        ))}
      </div>
    </div>
  );
};

export default FilterBar;
