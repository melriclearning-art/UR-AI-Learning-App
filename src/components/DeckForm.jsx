import { useState } from 'react';

function DeckForm({ deck, onSave, onCancel }) {
  const [name, setName] = useState(deck?.name ?? '');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (name.trim()) onSave(name.trim());
  };

  return (
    <div className="modal-overlay" onClick={(e) => e.target === e.currentTarget && onCancel()}>
      <div className="modal">
        <h2>{deck ? 'Edit Deck' : 'New Deck'}</h2>
        <form onSubmit={handleSubmit}>
          <label className="field-label">
            Deck Name
            <input
              type="text"
              className="field-input"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. Spanish Verbs"
              autoFocus
            />
          </label>
          <div className="modal-actions">
            <button type="button" className="btn btn-ghost" onClick={onCancel}>
              Cancel
            </button>
            <button type="submit" className="btn btn-primary" disabled={!name.trim()}>
              {deck ? 'Save Changes' : 'Create Deck'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default DeckForm;
