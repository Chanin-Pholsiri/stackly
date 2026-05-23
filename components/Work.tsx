import { ArrowUpRight } from 'lucide-react';
import FadeIn from './FadeIn';

const projects = [
  {
    name: 'FlowHR',
    type: 'SaaS Platform',
    description: 'Full HR management system — onboarding, payroll, leave tracking for 500+ employees.',
    tags: ['Next.js', 'Prisma', 'PostgreSQL'],
    bg: '#0f172a',
    fg: '#f8fafc',
    accent: '#3b82f6',
  },
  {
    name: 'Cartify',
    type: 'E-Commerce',
    description: 'High-conversion storefront with real-time inventory and multi-payment gateway support.',
    tags: ['React', 'Node.js', 'Stripe'],
    bg: '#eff6ff',
    fg: '#0f172a',
    accent: '#2563eb',
  },
  {
    name: 'DataPulse',
    type: 'Analytics Dashboard',
    description: 'Real-time analytics platform processing 2M+ events/day with live charts and alerts.',
    tags: ['Next.js', 'ClickHouse', 'WebSockets'],
    bg: '#f0fdf4',
    fg: '#0f172a',
    accent: '#16a34a',
  },
  {
    name: 'Schedulo',
    type: 'Booking App',
    description: 'Multi-location appointment scheduling with calendar sync and automated reminders.',
    tags: ['React', 'Supabase', 'Resend'],
    bg: '#fdf4ff',
    fg: '#0f172a',
    accent: '#9333ea',
  },
];

export default function Work() {
  return (
    <section id="work" className="py-32 px-6" style={{ background: 'var(--bg)' }}>
      <div className="max-w-7xl mx-auto">
        <FadeIn>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-16">
            <div>
              <p className="text-sm font-semibold tracking-[0.2em] uppercase mb-4" style={{ color: 'var(--accent)' }}>
                Selected Work
              </p>
              <h2 className="text-5xl sm:text-6xl font-bold leading-tight" style={{ color: 'var(--fg)' }}>
                Case Studies
              </h2>
            </div>
            <a
              href="#contact"
              className="text-sm underline underline-offset-4 self-end sm:self-auto transition-opacity hover:opacity-60"
              style={{ color: 'var(--fg-muted)' }}
            >
              Start your project →
            </a>
          </div>
        </FadeIn>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {projects.map((p, i) => (
            <FadeIn key={p.name} delay={i * 0.09}>
              <div
                className="group relative rounded-2xl p-8 min-h-64 flex flex-col justify-between cursor-pointer hover:-translate-y-1 transition-transform duration-300 overflow-hidden"
                style={{ background: p.bg }}
              >
                <div className="flex items-start justify-between">
                  <span className="text-xs font-medium px-3 py-1.5 rounded-full" style={{ background: `${p.accent}22`, color: p.accent }}>
                    {p.type}
                  </span>
                  <ArrowUpRight
                    size={18}
                    className="opacity-0 group-hover:opacity-100 transition-opacity"
                    style={{ color: p.accent }}
                  />
                </div>
                <div>
                  <h3 className="text-2xl font-bold mb-2" style={{ color: p.fg }}>{p.name}</h3>
                  <p className="text-sm leading-relaxed mb-5 opacity-70" style={{ color: p.fg }}>
                    {p.description}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {p.tags.map(t => (
                      <span
                        key={t}
                        className="text-xs px-2.5 py-1 rounded-md font-mono"
                        style={{ background: `${p.fg}12`, color: p.fg, opacity: 0.7 }}
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
