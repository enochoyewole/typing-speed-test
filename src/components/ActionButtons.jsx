import React from 'react';

const ActionButtons = ({ hasStarted, isRunning, onStart, onRestart }) => {
  return (
    <div className="action-buttons">
      {!hasStarted ? (
        <button className="btn primary" onClick={onStart}>
          Start Typing Test
        </button>
      ) : (
        <button className="btn secondary" onClick={onRestart}>
          Restart
        </button>
      )}
    </div>
  );
};

export default ActionButtons;