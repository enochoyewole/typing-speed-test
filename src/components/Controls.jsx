import React from 'react';

const Controls = ({ currentDifficulty, setCurrentDifficulty, currentMode, setCurrentMode, onDifficultyChange, onModeChange }) => {
  const difficulties = ['easy', 'medium', 'hard'];
  const modes = ['timed', 'endless'];

  return (
    <div className="controls">
      <div className="control-group">
        <label>Difficulty:</label>
        <div className="buttons">
          {difficulties.map(diff => (
            <button
              key={diff}
              className={`btn ${currentDifficulty === diff ? 'active' : ''}`}
              onClick={() => {
                setCurrentDifficulty(diff);
                onDifficultyChange();
              }}
            >
              {diff.charAt(0).toUpperCase() + diff.slice(1)}
            </button>
          ))}
        </div>
      </div>
      <div className="control-group">
        <label>Mode:</label>
        <div className="buttons">
          {modes.map(mode => (
            <button
              key={mode}
              className={`btn ${currentMode === mode ? 'active' : ''}`}
              onClick={() => {
                setCurrentMode(mode);
                onModeChange();
              }}
            >
              {mode.charAt(0).toUpperCase() + mode.slice(1)}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Controls;