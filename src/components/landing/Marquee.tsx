const WORDS = ['Learn', 'Ask', 'Practise', 'Get hired', 'CV reviews', 'Mock interviews', 'Project feedback', 'LinkedIn'];

// the track holds two identical halves and slides by exactly one half, so the loop never jumps;
// each half is long enough to fill very wide screens
const HALF = Array.from({ length: 3 }, () => WORDS.map((w) => `${w} —`).join(' ')).join(' ') + ' ';

/** One full-width ribbon of keywords whose letters scroll left, a divider under the hero */
export function Marquee() {
  return (
    <div aria-hidden className="overflow-hidden bg-page py-8 sm:py-12">
      <div className="w-full bg-ink py-6 shadow-lg sm:py-9">
        <div className="flex w-max animate-marquee-left whitespace-nowrap" style={{ animationDuration: '45s' }}>
          <p className="font-display text-2xl font-semibold text-white sm:text-4xl">{HALF}</p>
          <p className="font-display text-2xl font-semibold text-white sm:text-4xl">{HALF}</p>
        </div>
      </div>
    </div>
  );
}
