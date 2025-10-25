// DeckUtils.js
// Utilities for creating and shuffling the deck

const SUITS = ['♥', '♦', '♣', '♠'];
const VALUES = ['A', '2', '3', '4', '5', '6', '7', '8', '9', '10', 'J', 'Q', 'K'];

/**
 * Creates a standard 52-card deck.
 */
function createFullDeck() {
  const deck = [];
  let idCounter = 1;
  SUITS.forEach(suit => {
    VALUES.forEach(value => {
      deck.push({
        id: `${suit}-${value}-${idCounter++}`,
        suit,
        value,
        isWild: false
      });
    });
  });
  return deck;
}

/**
 * Fisher-Yates shuffle.
 */
function shuffle(array) {
  const a = [...array];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

/**
 * Creates a random wildcard.
 */
function createWildcard() {
  const randomSuit = SUITS[Math.floor(Math.random() * SUITS.length)];
  const randomValue = VALUES[Math.floor(Math.random() * VALUES.length)];
  return {
    id: `WILD-${randomSuit}-${randomValue}-${Date.now()}-${Math.random()}`,
    suit: randomSuit,
    value: randomValue,
    isWild: true
  };
}
