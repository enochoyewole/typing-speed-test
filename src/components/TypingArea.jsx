import React from 'react';

const TypingArea = ({ currentPassage, typedText, onTyping, inputRef, disabled }) => {
  const normalize = s => s.replace(/[\u2018\u2019]/g, "'").replace(/[\u201C\u201D]/g, '"').replace(/\u2014/g, '--');

  const renderPassage = () => {
    return currentPassage.split('').map((char, i) => {
      let className = 'char';
      if (i < typedText.length) {
        if (normalize(typedText[i]) === normalize(char)) {
          className += ' correct';
        } else {
          className += ' incorrect';
        }
      } else if (i === typedText.length) {
        className += ' cursor';
      }
      return <span key={i} className={className}>{char}</span>;
    });
  };

  return (
    <div className="typing-area">
      <div className="passage-display">
        {renderPassage()}
      </div>
      <textarea
        ref={inputRef}
        value={typedText}
        onChange={onTyping}
        disabled={disabled}
        placeholder="Start typing here..."
      />
    </div>
  );
};

export default TypingArea;