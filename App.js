// App.js
function App() {
  const [deck, setDeck] = React.useState(() => shuffle(createFullDeck()));
  const [hand, setHand] = React.useState([]);
  const [pickedCardId, setPickedCardId] = React.useState(null);

  const dealCards = (count) => {
    const newDeck = [...deck];
    const dealt = [];
    for (let i = 0; i < count && newDeck.length > 0; i++) {
      dealt.push(newDeck.shift());
    }
    setDeck(newDeck);
    setHand(dealt);
    setPickedCardId(null);
  };

  return (
    <div className="flex flex-col items-center space-y-8">
      <h1 className="text-4xl font-bold tracking-wide text-amber-400 drop-shadow-md">🎴 React Card Deck</h1>

      <div className="flex flex-wrap justify-center gap-4">
        <button onClick={() => dealCards(5)} className="bg-emerald-600 hover:bg-emerald-700 text-white font-semibold px-4 py-2 rounded-xl shadow-md">Deal 5</button>
        <button onClick={() => dealCards(7)} className="bg-emerald-600 hover:bg-emerald-700 text-white font-semibold px-4 py-2 rounded-xl shadow-md">Deal 7</button>
      </div>

      <p className="text-gray-300 text-sm">{deck.length > 0 ? `Cards remaining: ${deck.length}` : 'No cards remaining!'}</p>

      <div className="grid grid-cols-6 gap-4 justify-items-center">
        {hand.map(card => (
          <Card key={card.id} card={card} isPicked={card.id === pickedCardId} onClick={() => setPickedCardId(card.id)} />
        ))}
      </div>
    </div>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(<App />);
