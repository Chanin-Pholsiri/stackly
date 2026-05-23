import { Check } from 'lucide-react';
import FadeIn from './FadeIn';

const plans = [
  {
    name: 'MVP',
    price: '฿80,000',
    period: 'starting at',
    description: 'Launch a working product fast. Perfect for validating your idea with real users.',
    features: [
      'Up to 5 core features',
      'Responsive web app',
      'Basic auth & database',
      'Deployed to production',
      '2 weeks of bug support',
    ],
    cta: 'Get Started',
    highlight: false,
  },
  {
    name: 'Product',
    price: '฿200,000',
    period: 'starting at',
    description: 'A complete, polished product ready to grow. Built for performance and scale.',
    features: [
      'Unlimited features',
      'Custom UI/UX design',
      'Advanced auth & roles',
      'Admin dashboard',
      'CI/CD pipeline setup',
      '60-day support included',
    ],
    cta: 'Most Popular',
    highlight: true,
  },
  {
    name: 'Retainer',
    price: '฿45,000',
    period: 'per month',
    description: 'Ongoing development partner. Your dedicated engineering team, on demand.',
    features: [
      '60 hours/month dev time',
      'Priority response',
      'Weekly progress reports',
      'Monitoring & uptime',
      'Unlimited minor updates',
      'Cancel anytime',
    ],
    cta: 'Talk to Us',
    highlight: false,
  },
];

export default function Pricing() {
  return (
    <section id="pricing" className="py-32 px-6" style={{ background: 'var(--bg)' }}>
      <div className="max-w-7xl mx-auto">
        <FadeIn>
          <p className="text-sm font-semibold tracking-[0.2em] uppercase mb-4" style={{ color: 'var(--accent)' }}>
            Investment
          </p>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-16">
            <h2 className="text-5xl sm:text-6xl font-bold leading-tight" style={{ color: 'var(--fg)' }}>
              Pricing
            </h2>
            <p className="max-w-sm text-sm leading-relaxed" style={{ color: 'var(--fg-muted)' }}>
              Fixed-price projects. No surprises, no hourly billing anxiety. Every engagement starts with a free discovery call.
            </p>
          </div>
        </FadeIn>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {plans.map((plan, i) => (
            <FadeIn key={plan.name} delay={i * 0.09}>
              <div
                className="rounded-2xl p-8 flex flex-col h-full"
                style={
                  plan.highlight
                    ? { background: 'var(--accent)', color: '#fff' }
                    : { background: 'var(--bg-soft)', border: '1px solid var(--border)' }
                }
              >
                <div className="mb-6">
                  <p className="text-xs font-semibold tracking-widest uppercase mb-4" style={{ color: plan.highlight ? 'rgba(255,255,255,0.6)' : 'var(--accent)' }}>
                    {plan.name}
                  </p>
                  <p className="text-xs mb-1" style={{ color: plan.highlight ? 'rgba(255,255,255,0.5)' : 'var(--fg-muted)' }}>
                    {plan.period}
                  </p>
                  <div className="text-4xl font-bold mb-3" style={{ color: plan.highlight ? '#fff' : 'var(--fg)' }}>
                    {plan.price}
                  </div>
                  <p className="text-sm leading-relaxed" style={{ color: plan.highlight ? 'rgba(255,255,255,0.7)' : 'var(--fg-muted)' }}>
                    {plan.description}
                  </p>
                </div>

                <ul className="flex flex-col gap-3 flex-1 mb-8">
                  {plan.features.map(f => (
                    <li key={f} className="flex items-start gap-2.5 text-sm">
                      <Check size={15} className="mt-0.5 flex-shrink-0" style={{ color: plan.highlight ? 'rgba(255,255,255,0.8)' : 'var(--accent)' }} />
                      <span style={{ color: plan.highlight ? 'rgba(255,255,255,0.8)' : 'var(--fg-muted)' }}>{f}</span>
                    </li>
                  ))}
                </ul>

                <a
                  href="#contact"
                  className="text-center py-3.5 rounded-full text-sm font-semibold transition-opacity hover:opacity-80"
                  style={
                    plan.highlight
                      ? { background: '#fff', color: 'var(--accent)' }
                      : { background: 'var(--fg)', color: '#fff' }
                  }
                >
                  {plan.cta}
                </a>
              </div>
            </FadeIn>
          ))}
        </div>

        <FadeIn delay={0.3}>
          <p className="text-center text-sm mt-10" style={{ color: 'var(--fg-muted)' }}>
            All prices in Thai Baht, starting prices. Final quote based on scope.{' '}
            <a href="#contact" className="underline underline-offset-4" style={{ color: 'var(--accent)' }}>
              Book a free call.
            </a>
          </p>
        </FadeIn>
      </div>
    </section>
  );
}
