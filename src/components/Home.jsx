import { useState } from 'react';
import DeckForm from './DeckForm';

function Home({ decks, onSelectDeck, onAddDeck }) {
  const [showForm, setShowForm] = useState(false);

  return (
    <div className="container">
      <header className="app-header">
        <div>
          <h1 className="app-title">Study Cards</h1>
          <p className="app-subtitle">Your personal flashcard library</p>
        </div>
        <button className="btn btn-primary" onClick={() => setShowForm(true)}>
          + New Deck
        </button>
      </header>

      {decks.length === 0 ? (
        <div className="empty-state">
          <p>No decks yet.</p>
          <p>Create your first deck to get started!</p>
        </div>
      ) : (
        <div className="deck-grid">
          {decks.map((deck) => (
            <button key={deck.id} className="deck-card" onClick={() => onSelectDeck(deck.id)}>
              <h2 className="deck-card-name">{deck.name}</h2>
              <p className="deck-card-count">
                {deck.cards.length} card{deck.cards.length !== 1 ? 's' : ''}
              </p>
            </button>
          ))}
        </div>
      )}

      {showForm && (
        <DeckForm
          onSave={(name) => {
            onAddDeck(name);
            setShowForm(false);
          }}
          onCancel={() => setShowForm(false)}
        />
      )}
    </div>
  );
}

export default Home;
