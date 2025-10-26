// DeckUtils.js
// StAuth10244: I Abdussameea Patel, 000915103 certify that this material is my original work.
// No other person’s work has been used without due acknowledgement.
// I have not made my work available to anyone else.
const SUITS = ['♥', '♦', '♣', '♠'];
const VALUES = ['A', '2', '3', '4', '5', '6', '7', '8', '9', '10', 'J', 'Q', 'K'];

function uid() {
  return Math.random().toString(36).slice(2, 9);
}

/**
 * Creates a standard 52-card deck.
 * Uses a short uid per deck so ids remain unique across resets/wildcards.
 */
function createFullDeck() {
  const deck = [];
  const deckPrefix = uid();
  let idCounter = 1;
  SUITS.forEach(suit => {
    VALUES.forEach(value => {
      deck.push({
        id: `${deckPrefix}-${suit}-${value}-${idCounter++}`,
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
    id: `WILD-${uid()}-${Date.now()}`,
    suit: randomSuit,
    value: randomValue,
    isWild: true
  };
}
