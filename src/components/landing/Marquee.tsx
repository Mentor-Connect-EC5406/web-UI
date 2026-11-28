const TOP = ['Learn', 'Ask', 'Practise', 'Get hired'];
const BOTTOM = ['Project feedback', 'CV reviews', 'Mock interviews', 'LinkedIn'];

function Strip({ words, className }: { words: string[]; className: string }) {
  const line = Array.from({ length: 4 }, () => words.map((w) => `${w} —`).join(' ')).join(' ');
  return (
    <div className={`absolute inset-x-[-5%] overflow-hidden py-3 whitespace-nowrap shadow-lg ${className}`}>
      <p className="font-display text-lg font-semibold text-white sm:text-xl">{line}</p>
    </div>
  );
}

/** Two crossed ribbons of keywords, a decorative divider under the hero */
export function Marquee() {
  return (
    <div aria-hidden className="relative h-32 overflow-hidden bg-page sm:h-40">
      <Strip words={BOTTOM} className="top-12 -rotate-3 bg-coral sm:top-16" />
      <Strip words={TOP} className="top-10 rotate-2 bg-ink sm:top-14" />
    </div>
  );
}
