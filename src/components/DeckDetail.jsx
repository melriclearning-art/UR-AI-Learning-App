import { useState } from 'react';
import DeckForm from './DeckForm';
import CardForm from './CardForm';

function DeckDetail({ deck, onBack, onStudy, onUpdateDeck, onDeleteDeck, onAddCard, onUpdateCard, onDeleteCard }) {
  const [editingDeck, setEditingDeck] = useState(false);
  const [addingCard, setAddingCard] = useState(false);
  const [editingCard, setEditingCard] = useState(null);

  const confirmDelete = (type, label) =>
    window.confirm(`Delete ${type} "${label}"? This cannot be undone.`);

  return (
    <div className="container">
      <header className="app-header">
        <button className="btn btn-ghost" onClick={onBack}>
          ← Back
        </button>
        <h1 className="app-title">{deck.name}</h1>
        <div className="header-actions">
          <button className="btn btn-ghost" onClick={() => setEditingDeck(true)}>
            Edit Name
          </button>
          <button
            className="btn btn-danger"
            onClick={() => confirmDelete('deck', deck.name) && onDeleteDeck()}
          >
            Delete Deck
          </button>
        </div>
      </header>

      <div className="section-bar">
        <p className="section-bar-count">
          {deck.cards.length} card{deck.cards.length !== 1 ? 's' : ''}
        </p>
        <div className="header-actions">
          {deck.cards.length > 0 && (
            <button className="btn btn-primary" onClick={onStudy}>
              Study Now
            </button>
          )}
          <button className="btn btn-secondary" onClick={() => setAddingCard(true)}>
            + Add Card
          </button>
        </div>
      </div>

      {deck.cards.length === 0 ? (
        <div className="empty-state">
          <p>No cards yet.</p>
          <p>Click &ldquo;Add Card&rdquo; to add your first one!</p>
        </div>
      ) : (
        <div className="card-list">
          {deck.cards.map((card) => (
            <div key={card.id} className="card-row">
              <div className="card-row-content">
                <span className="card-front-text">{card.front}</span>
                <span className="card-arrow">→</span>
                <span className="card-back-text">{card.back}</span>
              </div>
              <div className="header-actions">
                <button className="btn btn-ghost btn-sm" onClick={() => setEditingCard(card)}>
                  Edit
                </button>
                <button
                  className="btn btn-danger btn-sm"
                  onClick={() => confirmDelete('card', card.front) && onDeleteCard(deck.id, card.id)}
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {editingDeck && (
        <DeckForm
          deck={deck}
          onSave={(name) => {
            onUpdateDeck(deck.id, name);
            setEditingDeck(false);
          }}
          onCancel={() => setEditingDeck(false)}
        />
      )}

      {addingCard && (
        <CardForm
          onSave={(front, back) => {
            onAddCard(deck.id, front, back);
            setAddingCard(false);
          }}
          onCancel={() => setAddingCard(false)}
        />
      )}

      {editingCard && (
        <CardForm
          card={editingCard}
          onSave={(front, back) => {
            onUpdateCard(deck.id, editingCard.id, front, back);
            setEditingCard(null);
          }}
          onCancel={() => setEditingCard(null)}
        />
      )}
    </div>
  );
}

export default DeckDetail;
