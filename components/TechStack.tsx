import FadeIn from './FadeIn';

const categories = [
  {
    label: 'Frontend',
    techs: [
      { name: 'Next.js', color: '#000000' },
      { name: 'React', color: '#61dafb' },
      { name: 'TypeScript', color: '#3178c6' },
      { name: 'Tailwind CSS', color: '#38bdf8' },
      { name: 'Framer Motion', color: '#ff0066' },
    ],
  },
  {
    label: 'Backend',
    techs: [
      { name: 'Node.js', color: '#5fa04e' },
      { name: 'Express', color: '#000000' },
      { name: 'tRPC', color: '#398ccb' },
      { name: 'GraphQL', color: '#e10098' },
      { name: 'REST API', color: '#64748b' },
    ],
  },
  {
    label: 'Database',
    techs: [
      { name: 'PostgreSQL', color: '#4169e1' },
      { name: 'MySQL', color: '#00758f' },
      { name: 'MongoDB', color: '#47a248' },
      { name: 'Redis', color: '#dc382d' },
      { name: 'Prisma', color: '#2d3748' },
    ],
  },
  {
    label: 'Cloud & DevOps',
    techs: [
      { name: 'AWS', color: '#ff9900' },
      { name: 'Vercel', color: '#000000' },
      { name: 'Docker', color: '#2496ed' },
      { name: 'GitHub Actions', color: '#2088ff' },
      { name: 'Supabase', color: '#3ecf8e' },
    ],
  },
];

export default function TechStack() {
  return (
    <section id="stack" className="py-32 px-6" style={{ background: 'var(--bg)' }}>
      <div className="max-w-7xl mx-auto">
        <FadeIn>
          <p className="text-sm font-semibold tracking-[0.2em] uppercase mb-4" style={{ color: 'var(--accent)' }}>
            Tech Stack
          </p>
          <h2 className="text-5xl sm:text-6xl font-bold leading-tight mb-4" style={{ color: 'var(--fg)' }}>
            Tools We Use
          </h2>
          <p className="text-lg mb-16 max-w-lg" style={{ color: 'var(--fg-muted)' }}>
            Battle-tested technologies chosen for performance, developer experience, and long-term maintainability.
          </p>
        </FadeIn>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {categories.map((cat, ci) => (
            <FadeIn key={cat.label} delay={ci * 0.08}>
              <div className="rounded-2xl p-6 h-full" style={{ background: 'var(--bg-soft)', border: '1px solid var(--border)' }}>
                <p className="text-xs font-semibold tracking-widest uppercase mb-5" style={{ color: 'var(--fg-muted)' }}>
                  {cat.label}
                </p>
                <div className="flex flex-col gap-3">
                  {cat.techs.map((tech, ti) => (
                    <div key={tech.name} className="flex items-center gap-3">
                      <div
                        className="w-2 h-2 rounded-full flex-shrink-0"
                        style={{ background: tech.color }}
                      />
                      <span
                        className="text-sm font-mono"
                        style={{
                          color: 'var(--fg)',
                          animationDelay: `${ci * 0.08 + ti * 0.04}s`,
                        }}
                      >
                        {tech.name}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
