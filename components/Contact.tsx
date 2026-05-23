'use client';

import { useState } from 'react';
import { Send, CalendarDays } from 'lucide-react';
import FadeIn from './FadeIn';

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', budget: '', message: '' });
  const [sent, setSent] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
  };

  const inputCls = "w-full rounded-xl px-4 py-3.5 text-sm outline-none transition-colors";
  const inputStyle = {
    background: '#f8fafc',
    border: '1px solid var(--border)',
    color: 'var(--fg)',
  };

  return (
    <section id="contact" className="py-32 px-6" style={{ background: 'var(--bg-soft)' }}>
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-20">
        <FadeIn direction="right">
          <p className="text-sm font-semibold tracking-[0.2em] uppercase mb-4" style={{ color: 'var(--accent)' }}>
            Get In Touch
          </p>
          <h2 className="text-5xl sm:text-6xl font-bold leading-tight mb-6" style={{ color: 'var(--fg)' }}>
            Let&apos;s build<br />
            <span style={{ color: 'var(--accent)' }}>something</span><br />
            together.
          </h2>
          <p className="leading-relaxed max-w-sm mb-10 text-base" style={{ color: 'var(--fg-muted)' }}>
            Tell us about your project. We&apos;ll respond within 24 hours with a clear plan of action.
          </p>

          <div
            className="inline-flex items-center gap-3 px-6 py-4 rounded-2xl"
            style={{ background: 'var(--bg)', border: '1px solid var(--border)' }}
          >
            <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ background: '#eff6ff' }}>
              <CalendarDays size={18} style={{ color: 'var(--accent)' }} />
            </div>
            <div>
              <div className="text-sm font-semibold" style={{ color: 'var(--fg)' }}>Free Discovery Call</div>
              <div className="text-xs" style={{ color: 'var(--fg-muted)' }}>30 minutes · No commitment</div>
            </div>
          </div>

          <div className="mt-10 flex flex-col gap-3">
            <a href="mailto:hello@stackly.dev" className="text-sm transition-opacity hover:opacity-60" style={{ color: 'var(--fg-muted)' }}>
              hello@stackly.dev
            </a>
            <span className="text-sm" style={{ color: 'var(--fg-muted)' }}>Bangkok, Thailand (UTC+7)</span>
          </div>
        </FadeIn>

        <FadeIn direction="left" delay={0.15}>
          {sent ? (
            <div className="flex flex-col items-center justify-center h-full gap-5 text-center py-20">
              <div className="w-16 h-16 rounded-2xl flex items-center justify-center" style={{ background: '#eff6ff' }}>
                <Send size={24} style={{ color: 'var(--accent)' }} />
              </div>
              <h3 className="text-2xl font-bold" style={{ color: 'var(--fg)' }}>Message Sent!</h3>
              <p style={{ color: 'var(--fg-muted)' }}>We&apos;ll be in touch within 24 hours.</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col gap-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label className="text-xs font-medium tracking-wider uppercase mb-2 block" style={{ color: 'var(--fg-muted)' }}>Name</label>
                  <input type="text" name="name" required value={form.name} onChange={handleChange} placeholder="Your name" className={inputCls} style={inputStyle} />
                </div>
                <div>
                  <label className="text-xs font-medium tracking-wider uppercase mb-2 block" style={{ color: 'var(--fg-muted)' }}>Email</label>
                  <input type="email" name="email" required value={form.email} onChange={handleChange} placeholder="your@email.com" className={inputCls} style={inputStyle} />
                </div>
              </div>

              <div>
                <label className="text-xs font-medium tracking-wider uppercase mb-2 block" style={{ color: 'var(--fg-muted)' }}>Budget Range</label>
                <select name="budget" value={form.budget} onChange={handleChange} className={inputCls} style={inputStyle}>
                  <option value="">Select a range...</option>
                  <option value="under80">Under ฿80,000</option>
                  <option value="80-200">฿80,000 – ฿200,000</option>
                  <option value="200-500">฿200,000 – ฿500,000</option>
                  <option value="500+">฿500,000+</option>
                  <option value="retainer">Monthly Retainer</option>
                </select>
              </div>

              <div>
                <label className="text-xs font-medium tracking-wider uppercase mb-2 block" style={{ color: 'var(--fg-muted)' }}>Tell Us About Your Project</label>
                <textarea
                  name="message"
                  required
                  rows={5}
                  value={form.message}
                  onChange={handleChange}
                  placeholder="What are you building? What's the timeline? Any tech preferences?"
                  className={inputCls}
                  style={{ ...inputStyle, resize: 'none' }}
                />
              </div>

              <button
                type="submit"
                className="group flex items-center justify-center gap-2 py-4 rounded-full text-sm font-semibold transition-opacity hover:opacity-80"
                style={{ background: 'var(--accent)', color: '#fff' }}
              >
                Send Message
                <Send size={15} className="group-hover:translate-x-0.5 transition-transform" />
              </button>
            </form>
          )}
        </FadeIn>
      </div>
    </section>
  );
}
