import { useState, useEffect } from 'react';
import { loadDecks, saveDecks } from './storage';
import { sampleDecks } from './sampleData';
import Home from './components/Home';
import DeckDetail from './components/DeckDetail';
import StudyMode from './components/StudyMode';

function App() {
  const [decks, setDecks] = useState(() => loadDecks() ?? sampleDecks);
  const [view, setView] = useState({ screen: 'home' });

  useEffect(() => {
    saveDecks(decks);
  }, [decks]);

  const getDeck = (id) => decks.find((d) => d.id === id);

  const addDeck = (name) => {
    setDecks((prev) => [...prev, { id: crypto.randomUUID(), name, cards: [] }]);
  };

  const updateDeck = (id, name) => {
    setDecks((prev) => prev.map((d) => (d.id === id ? { ...d, name } : d)));
  };

  const deleteDeck = (id) => {
    setDecks((prev) => prev.filter((d) => d.id !== id));
  };

  const addCard = (deckId, front, back) => {
    const card = { id: crypto.randomUUID(), front, back };
    setDecks((prev) =>
      prev.map((d) => (d.id === deckId ? { ...d, cards: [...d.cards, card] } : d))
    );
  };

  const updateCard = (deckId, cardId, front, back) => {
    setDecks((prev) =>
      prev.map((d) =>
        d.id === deckId
          ? { ...d, cards: d.cards.map((c) => (c.id === cardId ? { ...c, front, back } : c)) }
          : d
      )
    );
  };

  const deleteCard = (deckId, cardId) => {
    setDecks((prev) =>
      prev.map((d) =>
        d.id === deckId ? { ...d, cards: d.cards.filter((c) => c.id !== cardId) } : d
      )
    );
  };

  if (view.screen === 'study') {
    const deck = getDeck(view.deckId);
    return (
      <StudyMode
        deck={deck}
        onDone={() => setView({ screen: 'detail', deckId: view.deckId })}
      />
    );
  }

  if (view.screen === 'detail') {
    const deck = getDeck(view.deckId);
    return (
      <DeckDetail
        deck={deck}
        onBack={() => setView({ screen: 'home' })}
        onStudy={() => setView({ screen: 'study', deckId: view.deckId })}
        onUpdateDeck={updateDeck}
        onDeleteDeck={() => {
          deleteDeck(view.deckId);
          setView({ screen: 'home' });
        }}
        onAddCard={addCard}
        onUpdateCard={updateCard}
        onDeleteCard={deleteCard}
      />
    );
  }

  return (
    <Home
      decks={decks}
      onSelectDeck={(id) => setView({ screen: 'detail', deckId: id })}
      onAddDeck={addDeck}
    />
  );
}

export default App;
