// Card.js
// StAuth10244: I Abdussameea Patel, 000915103 certify that this material is my original work.
// No other person’s work has been used without due acknowledgement.
// I have not made my work available to anyone else.
function Card({ card, isPicked, onClick }) {
  const isRed = card.suit === '♥' || card.suit === '♦';
  const baseColor = card.isWild
    ? 'bg-gradient-to-br from-pink-500 to-yellow-400 text-white'
    : isRed
    ? 'text-red-500 bg-white/10'
    : 'text-blue-400 bg-white/10';

  const border = isPicked ? 'ring-4 ring-amber-400' : 'border border-white/20';

  // deterministic rotation from id to avoid different rotation across renders
  const seed = card.id.split('').reduce((acc, ch) => acc + ch.charCodeAt(0), 0);
  const rotation = (seed % 9) - 4; // -4 .. +4 degrees

  return (
    <div
      onClick={onClick}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); onClick(); } }}
      className={`flex flex-col items-center justify-center w-20 h-28 rounded-2xl ${baseColor} ${border} shadow-lg
                  backdrop-blur-md transition-transform transform hover:-translate-y-2 hover:scale-105 hover:shadow-2xl cursor-pointer select-none`}
      style={{ transform: `rotate(${rotation}deg)` }}
      aria-pressed={isPicked}
      aria-label={`card ${card.value} ${card.suit}${card.isWild ? ' wildcard' : ''}`}
    >
      <span className="text-2xl font-bold">{card.value}</span>
      <span className="text-xl">{card.suit}</span>
      {card.isWild && <span className="text-xs mt-1 italic text-white">WILD</span>}
    </div>
  );
}
