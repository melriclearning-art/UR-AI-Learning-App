import { useState } from 'react';
import FlipCard from './FlipCard';

function StudyMode({ deck, onDone }) {
  const [queue, setQueue] = useState([...deck.cards]);
  const [masteredCount, setMasteredCount] = useState(0);
  const [currentIndex, setCurrentIndex] = useState(0);

  const totalCards = deck.cards.length;

  if (queue.length === 0) {
    return (
      <div className="container study-complete">
        <div className="complete-card">
          <p className="complete-emoji">🎉</p>
          <h1>Session Complete!</h1>
          <p className="complete-score">
            {masteredCount} out of {totalCards} cards mastered
          </p>
          <div className="complete-actions">
            <button className="btn btn-primary" onClick={onDone}>
              Back to Deck
            </button>
          </div>
        </div>
      </div>
    );
  }

  const card = queue[currentIndex];
  const progressPct = (masteredCount / totalCards) * 100;

  const handleGotIt = () => {
    const newQueue = queue.filter((_, i) => i !== currentIndex);
    setMasteredCount((n) => n + 1);
    setCurrentIndex((i) => Math.min(i, newQueue.length - 1));
    setQueue(newQueue);
  };

  const handleStillLearning = () => {
    const newQueue = [...queue];
    const [card] = newQueue.splice(currentIndex, 1);
    newQueue.push(card);
    setCurrentIndex(currentIndex % newQueue.length);
    setQueue(newQueue);
  };

  return (
    <div className="container">
      <header className="app-header">
        <button className="btn btn-ghost" onClick={onDone}>
          ✕ Exit
        </button>
        <h1 className="app-title">{deck.name}</h1>
        <span className="progress-badge">
          {masteredCount}/{totalCards} mastered
        </span>
      </header>

      <div className="progress-track">
        <div className="progress-fill" style={{ width: `${progressPct}%` }} />
      </div>

      <FlipCard key={card.id} card={card} onGotIt={handleGotIt} onStillLearning={handleStillLearning} />

      <p className="remaining-label">
        {queue.length} card{queue.length !== 1 ? 's' : ''} remaining
      </p>
    </div>
  );
}

export default StudyMode;
