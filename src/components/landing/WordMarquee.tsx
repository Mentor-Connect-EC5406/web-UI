import { cn } from '@/lib/cn';

const WORDS = ['CV reviews', 'Career', 'Mock interviews', 'Mentors', 'Get hired'];

// star-burst separator between words
function Star({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={cn('mx-8 inline-block size-10 shrink-0 sm:mx-12 sm:size-16', className)} aria-hidden>
      <path d="M12 1v22M1 12h22M4.2 4.2l15.6 15.6M19.8 4.2 4.2 19.8" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
}

function Half() {
  return (
    <div className="flex shrink-0 items-center">
      {[...WORDS, ...WORDS].map((word, i) => (
        <span key={i} className="flex items-center">
          <span className="font-display text-6xl font-medium tracking-tight sm:text-8xl">{word}</span>
          <Star />
        </span>
      ))}
    </div>
  );
}

/** Oversized coral words with star separators scrolling horizontally; a decorative band between sections */
export function WordMarquee({ reverse = false }: { reverse?: boolean }) {
  return (
    <div aria-hidden className="overflow-hidden bg-page py-10 text-coral sm:py-14">
      <div
        className={cn('flex w-max whitespace-nowrap', reverse ? 'animate-marquee-right' : 'animate-marquee-left')}
        style={{ animationDuration: '60s' }}
      >
        <Half />
        <Half />
      </div>
    </div>
  );
}
