import { useState, useEffect } from 'react';

function FlipCard({ card, onGotIt, onStillLearning }) {
  const [flipped, setFlipped] = useState(false);

  useEffect(() => {
    setFlipped(false);
  }, [card.id]);

  return (
    <div className="flip-card-wrapper">
      <div
        className={`flip-card ${flipped ? 'flipped' : ''}`}
        onClick={() => setFlipped((f) => !f)}
        role="button"
        aria-label={flipped ? 'Click to see question' : 'Click to reveal answer'}
      >
        <div className="flip-card-inner">
          <div className="flip-card-face flip-card-front">
            <p className="face-label">Question</p>
            <p className="face-text">{card.front}</p>
            <p className="face-hint">Tap to reveal answer</p>
          </div>
          <div className="flip-card-face flip-card-back">
            <p className="face-label">Answer</p>
            <p className="face-text">{card.back}</p>
          </div>
        </div>
      </div>

      <div className={`flip-card-actions ${flipped ? 'visible' : ''}`}>
        <button className="btn btn-success" onClick={onGotIt} disabled={!flipped}>
          Got it ✓
        </button>
        <button className="btn btn-warning" onClick={onStillLearning} disabled={!flipped}>
          Still learning ↺
        </button>
      </div>
    </div>
  );
}

export default FlipCard;
