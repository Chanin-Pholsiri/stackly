import { Globe, Smartphone, LayoutDashboard, Rocket, ShieldCheck, Headphones } from 'lucide-react';
import FadeIn from './FadeIn';

const services = [
  {
    icon: Globe,
    title: 'Web Application Development',
    description: 'Full-stack web apps built for performance and scale. From SaaS platforms to internal tools — we handle everything from database to deployment.',
  },
  {
    icon: Rocket,
    title: 'MVP & Rapid Prototyping',
    description: 'Go from idea to live product in weeks. We move fast without cutting corners, so you can test, learn, and iterate with confidence.',
  },
  {
    icon: LayoutDashboard,
    title: 'Dashboard & Admin Panels',
    description: 'Custom dashboards and data-rich interfaces that turn complex information into clear, actionable insights.',
  },
  {
    icon: Smartphone,
    title: 'Progressive Web Apps',
    description: 'App-like experiences on the web — offline support, push notifications, and native-feel interactions without the App Store friction.',
  },
  {
    icon: ShieldCheck,
    title: 'Performance & Security Audit',
    description: "We review existing codebases for bottlenecks, vulnerabilities, and scaling issues — then fix them.",
  },
  {
    icon: Headphones,
    title: 'Ongoing Maintenance & Support',
    description: 'Monthly retainer plans for monitoring, updates, and feature development. Your product, always running smooth.',
  },
];

export default function Services() {
  return (
    <section id="services" className="py-32 px-6" style={{ background: 'var(--bg-soft)' }}>
      <div className="max-w-7xl mx-auto">
        <FadeIn>
          <p className="text-sm font-semibold tracking-[0.2em] uppercase mb-4" style={{ color: 'var(--accent)' }}>
            What We Do
          </p>
          <h2 className="text-5xl sm:text-6xl font-bold leading-tight mb-4" style={{ color: 'var(--fg)' }}>
            Services
          </h2>
          <p className="text-lg mb-16 max-w-xl" style={{ color: 'var(--fg-muted)' }}>
            End-to-end web development — from architecture and design to launch and beyond.
          </p>
        </FadeIn>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {services.map((s, i) => (
            <FadeIn key={s.title} delay={i * 0.07}>
              <div
                className="group rounded-2xl p-7 h-full hover:-translate-y-1 transition-transform duration-300"
                style={{ background: 'var(--bg)', border: '1px solid var(--border)' }}
              >
                <div
                  className="w-11 h-11 rounded-xl flex items-center justify-center mb-5"
                  style={{ background: '#eff6ff' }}
                >
                  <s.icon size={20} style={{ color: 'var(--accent)' }} />
                </div>
                <h3 className="text-lg font-semibold mb-3" style={{ color: 'var(--fg)' }}>
                  {s.title}
                </h3>
                <p className="text-sm leading-relaxed" style={{ color: 'var(--fg-muted)' }}>
                  {s.description}
                </p>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
