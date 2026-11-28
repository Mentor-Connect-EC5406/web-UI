import { ArrowDown, Briefcase, GraduationCap, type LucideIcon } from 'lucide-react';
import { cn } from '@/lib/cn';
import { useInView } from '@/hooks/useInView';

const JOURNEY: { icon?: LucideIcon; title: string; text: string }[] = [
  { icon: GraduationCap, title: 'University', text: 'Lectures, projects and exams' },
  { title: 'MentorConnect', text: 'Guidance from professionals who made the same move' },
  { icon: Briefcase, title: 'Industry', text: 'Real teams, real deadlines, real expectations' },
];

/** The campus-to-career path, with MentorConnect as the bridge in the middle, on a dark panel */
function GapBridge() {
  const { ref, isInView } = useInView({ threshold: 0.25 });
  return (
    <div ref={ref} className="mx-auto w-full max-w-4xl rounded-[2rem] bg-ink p-6 shadow-xl sm:p-10">
      <ol aria-label="From university to industry" className="mx-auto w-full max-w-md space-y-3 text-left">
        {JOURNEY.map((step, i) => (
          <li
            key={step.title}
            className={cn(
              'transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]',
              isInView ? 'translate-y-0 opacity-100' : '-translate-y-6 opacity-0',
            )}
            style={{ transitionDelay: `${i * 350}ms` }}
          >
            <div
              className={cn(
                'flex items-center gap-4 rounded-2xl border border-white/10 bg-white/10 p-4 backdrop-blur-sm transition duration-300 hover:-translate-y-0.5 hover:border-coral/50 hover:bg-white/15',
                i === 1 && 'animate-bridge-glow',
              )}
            >
              <span className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-white/10">
                {step.icon ? (
                  <step.icon className="size-6 text-white/80" aria-hidden />
                ) : (
                  <img src="/brand/mentor-cap-mark.png" alt="MentorConnect" className="size-8.5 object-contain" />
                )}
              </span>
              <div>
                <span className="block font-display font-bold text-white">{step.title}</span>
                <span className="block text-sm text-white/60">{step.text}</span>
              </div>
            </div>
            {i < JOURNEY.length - 1 && (
              <div
                className={cn('flex justify-center py-1.5 transition-opacity duration-500', isInView ? 'opacity-100' : 'opacity-0')}
                style={{ transitionDelay: `${i * 350 + 500}ms` }}
              >
                <ArrowDown
                  className="size-5.5 animate-arrow-flow stroke-[2.5] text-coral"
                  style={{ animationDelay: `${i * 300}ms` }}
                  aria-hidden
                />
              </div>
            )}
          </li>
        ))}
      </ol>
    </div>
  );
}

interface HeroSectionProps {
  onLogIn: () => void;
  onGetStarted: () => void;
}

/** Centered hero: pill badge, oversized three-tone headline, black and white pill buttons, dark bridge panel */
export function HeroSection({ onLogIn, onGetStarted }: HeroSectionProps) {
  return (
    <section className="bg-page px-6 pt-10 pb-16 sm:px-10 lg:px-14 lg:pt-14">
      <div className="mx-auto flex max-w-6xl flex-col items-center text-center">
        <span className="inline-flex items-center gap-2 rounded-full bg-ink px-4 py-2 text-sm font-semibold text-white shadow-lg">
          <span className="size-2 rounded-full bg-emerald-400" aria-hidden /> For undergraduates &amp; fresh graduates
        </span>

        <p className="mt-8 font-hand text-2xl text-coral sm:text-3xl">( Connect. Learn. Grow. )</p>

        <h1 className="mt-2 font-display text-5xl leading-[1.02] font-semibold tracking-tighter text-ink sm:text-7xl lg:text-[88px]">
          <span className="text-ink">Bridge the gap</span>
          <br />
          <span className="text-coral">between university</span>
          <br />
          <span className="text-ink-soft">and </span>
          <span className="text-ink">industry.</span>
        </h1>

        <p className="mt-8 max-w-xl text-base text-ink-secondary sm:text-lg">
          University teaches the theory. A mentor shows you the path. Get 1:1 guidance on your CV, interviews, projects
          and first job from people working in the industry.
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
          <button
            type="button"
            onClick={onGetStarted}
            className="inline-flex min-w-[150px] items-center justify-center rounded-full bg-ink px-8 py-3.5 text-base font-semibold text-white shadow-lg transition hover:bg-brand-hover"
          >
            Get started
          </button>
          <button
            type="button"
            onClick={onLogIn}
            className="inline-flex min-w-[150px] items-center justify-center rounded-full bg-white px-8 py-3.5 text-base font-semibold text-ink transition hover:bg-neutral-100"
          >
            Login
          </button>
        </div>

        <div className="mt-14 w-full">
          <GapBridge />
        </div>
      </div>
    </section>
  );
}
