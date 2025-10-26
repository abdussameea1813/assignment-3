// App.js
// StAuth10244: I Abdussameea Patel, 000915103 certify that this material is my original work.
// No other person’s work has been used without due acknowledgement.
// I have not made my work available to anyone else.
function useLocalState(key, initial) {
  const [state, setState] = React.useState(() => {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : initial;
    } catch {
      return initial;
    }
  });
  React.useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(state));
    } catch {}
  }, [key, state]);
  return [state, setState];
}

function App() {
  const [deck, setDeck] = useLocalState("deck", shuffle(createFullDeck()));
  const [hand, setHand] = useLocalState("hand", []);
  const [pickedCardId, setPickedCardId] = React.useState(null);

  // rest of handlers unchanged from previous commit...
  // (dealCards, handleDraw, handleReset, handleRegroup, handleWildcard, handleCardClick, handleToss)
  // For brevity, reuse their implementations (same as last commit).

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

  const handleDraw = () => {
    if (deck.length === 0) return;
    const newCard = deck[0];
    setDeck(deck.slice(1));
    setHand([...hand, newCard]);
  };

  const handleReset = () => {
    const fresh = shuffle(createFullDeck());
    setDeck(fresh);
    setHand([]);
    setPickedCardId(null);
  };

  const handleRegroup = () => {
    setHand(shuffle(hand));
  };

  const handleWildcard = () => {
    setHand([...hand, createWildcard()]);
  };

  const handleCardClick = (clickedId) => {
    if (!pickedCardId) {
      setPickedCardId(clickedId);
    } else if (pickedCardId === clickedId) {
      setPickedCardId(null);
    } else {
      const newHand = [...hand];
      const i1 = newHand.findIndex((c) => c.id === pickedCardId);
      const i2 = newHand.findIndex((c) => c.id === clickedId);
      if (i1 >= 0 && i2 >= 0) {
        [newHand[i1], newHand[i2]] = [newHand[i2], newHand[i1]];
        setHand(newHand);
      }
      setPickedCardId(null);
    }
  };

  const handleToss = () => {
    if (!pickedCardId) return;
    setHand(hand.filter((c) => c.id !== pickedCardId));
    setPickedCardId(null);
  };

  React.useEffect(() => {
    function onKey(e) {
      // don't trigger when typing in input (none exist now) — guard anyway
      if (["INPUT", "TEXTAREA"].includes(document.activeElement.tagName))
        return;

      const key = e.key.toLowerCase();
      if (key === "d") handleDraw();
      if (key === "r") handleReset();
      if (key === "w") handleWildcard();
      if (key === "t") handleToss();
      if (key === "g") handleRegroup();
      // digits 1-9 -> deal that many (but cap to 9)
      if (/\d/.test(key)) {
        const n = parseInt(key, 10);
        if (n > 0) dealCards(n);
      }
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [deck, hand, pickedCardId]); // keep deps to ensure handlers have latest state

  const exportHand = () => {
    const data = JSON.stringify(hand, null, 2);
    const blob = new Blob([data], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "hand.json";
    a.click();
    URL.revokeObjectURL(url);
  };

  const importHandFile = (file) => {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      try {
        const parsed = JSON.parse(ev.target.result);
        if (Array.isArray(parsed)) {
          setHand(parsed);
          // remove any picked card id if not present
          setPickedCardId(null);
        } else {
          alert("Invalid hand file (expected JSON array).");
        }
      } catch (err) {
        alert("Failed to parse JSON: " + err.message);
      }
    };
    reader.readAsText(file);
  };

  return (
    <div className="flex flex-col items-center space-y-8">
      <h1 className="text-4xl font-bold tracking-wide text-amber-400 drop-shadow-md">
        🎴 React Card Deck
      </h1>

      {/* Buttons */}
      <div className="flex flex-wrap justify-center gap-4">
        <button
          onClick={() => dealCards(5)}
          aria-label="Deal five cards"
          className="bg-emerald-600 hover:bg-emerald-700 focus:outline focus:outline-2 focus:outline-amber-400 text-white font-semibold px-4 py-2 rounded-xl shadow-md transform hover:-translate-y-1"
        >
          Deal 5
        </button>

        <button
          onClick={() => dealCards(7)}
          className="bg-emerald-600 hover:bg-emerald-700 text-white font-semibold px-4 py-2 rounded-xl shadow-md transform hover:-translate-y-1"
        >
          Deal 7
        </button>
        <button
          onClick={handleDraw}
          className="bg-blue-600 hover:bg-blue-700 text-white font-semibold px-4 py-2 rounded-xl shadow-md transform hover:-translate-y-1"
        >
          Draw
        </button>
        <button
          onClick={handleReset}
          className="bg-gray-600 hover:bg-gray-700 text-white font-semibold px-4 py-2 rounded-xl shadow-md transform hover:-translate-y-1"
        >
          Reset
        </button>
        <button
          onClick={handleToss}
          className="bg-gray-600 hover:bg-gray-700 text-white font-semibold px-4 py-2 rounded-xl shadow-md transform hover:-translate-y-1"
        >
          Toss
        </button>
        <button
          onClick={handleWildcard}
          className="bg-fuchsia-600 hover:bg-fuchsia-700 text-white font-semibold px-4 py-2 rounded-xl shadow-md transform hover:-translate-y-1"
        >
          Wildcard
        </button>
        <button
          onClick={handleRegroup}
          className="bg-blue-600 hover:bg-blue-700 text-white font-semibold px-4 py-2 rounded-xl shadow-md transform hover:-translate-y-1"
        >
          Regroup
        </button>
        <div className="flex items-center gap-2">
          <button
            onClick={exportHand}
            className="bg-yellow-600 hover:bg-yellow-700 text-white font-semibold px-3 py-2 rounded-xl shadow-md"
          >
            Export Hand
          </button>

          <label className="bg-white/10 hover:bg-white/20 text-white font-semibold px-3 py-2 rounded-xl shadow-md cursor-pointer">
            Import Hand
            <input
              type="file"
              accept=".json,application/json"
              onChange={(e) => importHandFile(e.target.files[0])}
              className="hidden"
            />
          </label>
        </div>
      </div>

      {/* Deck indicator + click area */}
      <div className="flex items-center gap-4">
        <div
          onClick={handleDraw}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === "Enter") handleDraw();
          }}
          className="w-24 h-12 flex items-center justify-center rounded-lg border border-white/20 bg-white/5 cursor-pointer shadow-inner"
          aria-label="Deck - click to draw"
        >
          <span className="text-sm">Deck</span>
        </div>

        <div className="text-gray-300 text-sm">
          {deck.length > 0
            ? `Cards remaining: ${deck.length}`
            : "No cards remaining!"}
        </div>
      </div>

      {/* Card Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4 justify-items-center">
        {hand.map((card) => (
          <Card
            key={card.id}
            card={card}
            isPicked={card.id === pickedCardId}
            onClick={() => handleCardClick(card.id)}
          />
        ))}
      </div>
    </div>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(<App />);
