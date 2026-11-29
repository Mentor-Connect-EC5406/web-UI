const BLACK_WORDS = ['Learn', 'Ask', 'Practise', 'Get hired'];
const CORAL_WORDS = ['Project feedback', 'CV reviews', 'Mock interviews', 'LinkedIn', 'Internships', 'First job', 'Career roadmaps'];

interface StripProps {
  words: string[];
  className: string;
  direction: 'left' | 'right';
  seconds: number;
}

function Strip({ words, className, direction, seconds }: StripProps) {
  // two identical halves, each long enough for very wide screens; sliding by one half loops without a jump
  const half = Array.from({ length: 4 }, () => words.map((w) => `${w} —`).join(' ')).join(' ') + ' ';
  return (
    <div className={`absolute inset-x-[-5%] overflow-hidden py-3.5 shadow-lg sm:py-4 ${className}`}>
      <div
        className={`flex w-max whitespace-nowrap ${direction === 'left' ? 'animate-marquee-left' : 'animate-marquee-right'}`}
        style={{ animationDuration: `${seconds}s` }}
      >
        <p className="font-display text-xl font-semibold text-white sm:text-2xl">{half}</p>
        <p className="font-display text-xl font-semibold text-white sm:text-2xl">{half}</p>
      </div>
    </div>
  );
}

/** Two crossed ribbons of keywords scrolling in opposite directions */
export function CrossedMarquee() {
  return (
    <div aria-hidden className="relative h-48 overflow-hidden bg-page sm:h-56">
      <Strip words={CORAL_WORDS} direction="right" seconds={50} className="top-20 -rotate-3 bg-coral sm:top-24" />
      <Strip words={BLACK_WORDS} direction="left" seconds={34} className="top-16 rotate-2 bg-ink sm:top-20" />
    </div>
  );
}
