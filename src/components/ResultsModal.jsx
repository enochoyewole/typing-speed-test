import React from 'react';

const ResultsModal = ({ wpm, accuracy, correct, incorrect, onClose, onRestart }) => {
  const pb = localStorage.getItem('typingPersonalBest');
  const isNewBest = !pb || wpm > parseInt(pb);

  if (isNewBest) {
    localStorage.setItem('typingPersonalBest', wpm);
  }

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal results-modal show" onClick={e => e.stopPropagation()}>
        <div className="modal-content">
          <h2 className="modal-title">
            {isNewBest ? 'High Score Smashed! 🎉' : 'Test Complete!'}
          </h2>
          <p className="modal-subtitle">
            {isNewBest ? `New personal best: ${wpm} WPM!` : `Solid run. Your best is ${pb} WPM.`}
          </p>
          <div className="results-stats">
            <div className="result">
              <span className="result-value">{wpm}</span>
              <span className="result-label">WPM</span>
            </div>
            <div className="result">
              <span className="result-value">{accuracy}%</span>
              <span className="result-label">Accuracy</span>
            </div>
            <div className="result">
              <span className="result-value">{correct}</span>
              <span className="result-label">Correct</span>
            </div>
            <div className="result">
              <span className="result-value">{incorrect}</span>
              <span className="result-label">Incorrect</span>
            </div>
          </div>
          <div className="modal-actions">
            <button className="btn-go-again" onClick={onRestart}>Go Again</button>
            <button className="btn secondary" onClick={onClose}>Close</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ResultsModal;