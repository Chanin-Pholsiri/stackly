import FadeIn from './FadeIn';

const steps = [
  {
    step: '01',
    title: 'Discovery Call',
    description:
      'We start with a free 30-minute call to understand your goals, timeline, and technical requirements. No sales pitch — just honest conversation.',
    duration: '30 min',
  },
  {
    step: '02',
    title: 'Proposal & Architecture',
    description:
      'We send a detailed proposal with tech stack, timeline, and cost breakdown. You get a clear architecture plan before a single line of code is written.',
    duration: '2–3 days',
  },
  {
    step: '03',
    title: 'Design & Prototype',
    description:
      'UI mockups and interactive prototypes come first. You approve the look and feel before we move into full development.',
    duration: '1–2 weeks',
  },
  {
    step: '04',
    title: 'Development & Testing',
    description:
      'Agile sprints with weekly demos. Continuous testing — unit, integration, and end-to-end — so nothing breaks in production.',
    duration: '4–12 weeks',
  },
  {
    step: '05',
    title: 'Launch & Handover',
    description:
      'We deploy, monitor, and hand over full documentation and codebase access. You own everything — no lock-in.',
    duration: '1 week',
  },
];

export default function Process() {
  return (
    <section id="process" className="py-32 px-6" style={{ background: 'var(--bg-soft)' }}>
      <div className="max-w-7xl mx-auto">
        <FadeIn>
          <p className="text-sm font-semibold tracking-[0.2em] uppercase mb-4" style={{ color: 'var(--accent)' }}>
            How We Work
          </p>
          <h2 className="text-5xl sm:text-6xl font-bold leading-tight mb-4" style={{ color: 'var(--fg)' }}>
            Our Process
          </h2>
          <p className="text-lg mb-16 max-w-lg" style={{ color: 'var(--fg-muted)' }}>
            Transparent, predictable, and built around your schedule. Here&apos;s exactly what working with Stackly looks like.
          </p>
        </FadeIn>

        <div className="relative">
          {/* Vertical line */}
          <div
            className="absolute left-6 top-0 bottom-0 w-px hidden sm:block"
            style={{ background: 'var(--border)' }}
          />

          <div className="flex flex-col gap-0">
            {steps.map((s, i) => (
              <FadeIn key={s.step} delay={i * 0.08}>
                <div className="relative sm:pl-20 pb-12">
                  {/* Circle on line */}
                  <div
                    className="hidden sm:flex absolute left-0 top-1 w-12 h-12 rounded-full items-center justify-center text-xs font-bold font-mono z-10"
                    style={{ background: 'var(--accent)', color: '#fff' }}
                  >
                    {s.step}
                  </div>

                  <div
                    className="rounded-2xl p-7 hover:-translate-y-0.5 transition-transform duration-300"
                    style={{ background: 'var(--bg)', border: '1px solid var(--border)' }}
                  >
                    <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3 mb-3">
                      <div className="flex items-center gap-3">
                        {/* Mobile step number */}
                        <span
                          className="sm:hidden text-xs font-bold font-mono px-2.5 py-1 rounded-full"
                          style={{ background: 'var(--accent)', color: '#fff' }}
                        >
                          {s.step}
                        </span>
                        <h3 className="text-xl font-semibold" style={{ color: 'var(--fg)' }}>
                          {s.title}
                        </h3>
                      </div>
                      <span
                        className="text-xs px-3 py-1.5 rounded-full font-mono whitespace-nowrap self-start"
                        style={{ background: '#eff6ff', color: 'var(--accent)' }}
                      >
                        {s.duration}
                      </span>
                    </div>
                    <p className="text-sm leading-relaxed" style={{ color: 'var(--fg-muted)' }}>
                      {s.description}
                    </p>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
