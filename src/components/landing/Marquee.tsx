const TOP = ['Learn', 'Ask', 'Practise', 'Get hired'];
const BOTTOM = ['Project feedback', 'CV reviews', 'Mock interviews', 'LinkedIn'];

interface StripProps {
  words: string[];
  className: string;
  /** Which way the letters travel */
  direction: 'left' | 'right';
  seconds: number;
}

function Strip({ words, className, direction, seconds }: StripProps) {
  const line = words.map((w) => `${w} —`).join(' ') + ' ';
  // the track holds two identical halves and slides by exactly one half, so the loop never jumps
  const half = line.repeat(4);
  return (
    <div className={`absolute inset-x-[-5%] overflow-hidden py-3 shadow-lg ${className}`}>
      <div
        className={`flex w-max whitespace-nowrap ${direction === 'left' ? 'animate-marquee-left' : 'animate-marquee-right'}`}
        style={{ animationDuration: `${seconds}s` }}
      >
        <p className="font-display text-lg font-semibold text-white sm:text-xl">{half}</p>
        <p className="font-display text-lg font-semibold text-white sm:text-xl">{half}</p>
      </div>
    </div>
  );
}

/** Two crossed ribbons of keywords whose letters scroll in opposite directions, a divider under the hero */
export function Marquee() {
  return (
    <div aria-hidden className="relative h-44 overflow-hidden bg-page sm:h-52">
      <Strip words={BOTTOM} direction="right" seconds={38} className="top-16 -rotate-3 bg-coral sm:top-20" />
      <Strip words={TOP} direction="left" seconds={32} className="top-14 rotate-2 bg-ink sm:top-18" />
    </div>
  );
}
