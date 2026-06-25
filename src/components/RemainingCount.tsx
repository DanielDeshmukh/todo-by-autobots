import React from 'react';
import './RemainingCount.css';

interface RemainingCountProps {
  count: number;
}

const RemainingCount: React.FC<RemainingCountProps> = ({ count }) => {
  const pluralize = (n: number, word: string) => (n === 1 ? word : `${word}s`);

  return (
    <div className="remaining-count">
      <span className="remaining-count-text">
        {count} {pluralize(count, 'item')} left
      </span>
    </div>
  );
};

export default RemainingCount;
