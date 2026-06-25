import { useState } from 'react';

function CardForm({ card, onSave, onCancel }) {
  const [front, setFront] = useState(card?.front ?? '');
  const [back, setBack] = useState(card?.back ?? '');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (front.trim() && back.trim()) onSave(front.trim(), back.trim());
  };

  return (
    <div className="modal-overlay" onClick={(e) => e.target === e.currentTarget && onCancel()}>
      <div className="modal">
        <h2>{card ? 'Edit Card' : 'New Card'}</h2>
        <form onSubmit={handleSubmit}>
          <label className="field-label">
            Front — Question / Term
            <textarea
              className="field-input"
              value={front}
              onChange={(e) => setFront(e.target.value)}
              placeholder="e.g. hablar"
              rows={3}
              autoFocus
            />
          </label>
          <label className="field-label">
            Back — Answer / Definition
            <textarea
              className="field-input"
              value={back}
              onChange={(e) => setBack(e.target.value)}
              placeholder="e.g. to speak"
              rows={3}
            />
          </label>
          <div className="modal-actions">
            <button type="button" className="btn btn-ghost" onClick={onCancel}>
              Cancel
            </button>
            <button
              type="submit"
              className="btn btn-primary"
              disabled={!front.trim() || !back.trim()}
            >
              {card ? 'Save Changes' : 'Add Card'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default CardForm;
