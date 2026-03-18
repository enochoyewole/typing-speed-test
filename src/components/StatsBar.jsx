import React from 'react';

const StatsBar = ({ wpm, accuracy, time }) => {
  return (
    <div className="stats-bar">
      <div className="stat">
        <span className="stat-value">{wpm}</span>
        <span className="stat-label">WPM</span>
      </div>
      <div className="stat">
        <span className="stat-value">{accuracy}</span>
        <span className="stat-label">%</span>
      </div>
      <div className="stat">
        <span className="stat-value">{time}</span>
        <span className="stat-label">SEC</span>
      </div>
    </div>
  );
};

export default StatsBar;