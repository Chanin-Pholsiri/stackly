'use client';

import { motion } from 'framer-motion';
import { ArrowRight, Code2, Zap } from 'lucide-react';

const stats = [
  { num: '60+', label: 'Products Shipped' },
  { num: '99%', label: 'Uptime SLA' },
  { num: '3x', label: 'Avg. Faster Launch' },
  { num: '15+', label: 'Tech Partners' },
];

export default function Hero() {
  return (
    <section className="min-h-screen flex flex-col justify-center px-6 pt-24" style={{ background: 'var(--bg)' }}>
      <div className="max-w-7xl mx-auto w-full">

        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium mb-10"
          style={{ background: '#eff6ff', color: 'var(--accent)', border: '1px solid #bfdbfe' }}
        >
          <Zap size={13} fill="currentColor" />
          Now accepting projects for Q3 2025
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="text-[clamp(2.8rem,9vw,8rem)] font-bold leading-[0.92] tracking-tight mb-8"
          style={{ color: 'var(--fg)' }}
        >
          We build<br />
          products that<br />
          <span style={{ color: 'var(--accent)' }}>scale.</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.4 }}
          className="text-lg leading-relaxed max-w-xl mb-10"
          style={{ color: 'var(--fg-muted)' }}
        >
          Stackly is a web development studio specializing in fast, scalable web applications —
          from MVPs to enterprise platforms.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.55 }}
          className="flex flex-col sm:flex-row items-start sm:items-center gap-4 mb-24"
        >
          <a
            href="#contact"
            className="group inline-flex items-center gap-2 px-7 py-4 rounded-full text-sm font-semibold transition-opacity hover:opacity-80"
            style={{ background: 'var(--accent)', color: '#fff' }}
          >
            Start a Project
            <ArrowRight size={16} className="group-hover:translate-x-0.5 transition-transform" />
          </a>
          <a
            href="#work"
            className="inline-flex items-center gap-2 px-7 py-4 rounded-full text-sm font-semibold transition-colors"
            style={{ background: 'var(--bg-soft)', color: 'var(--fg)', border: '1px solid var(--border)' }}
          >
            <Code2 size={15} />
            View Our Work
          </a>
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.7 }}
          className="grid grid-cols-2 sm:grid-cols-4 gap-8 pt-10"
          style={{ borderTop: '1px solid var(--border)' }}
        >
          {stats.map((s, i) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.8 + i * 0.08 }}
            >
              <div className="text-3xl font-bold" style={{ color: 'var(--accent)' }}>{s.num}</div>
              <div className="text-sm mt-1" style={{ color: 'var(--fg-muted)' }}>{s.label}</div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
