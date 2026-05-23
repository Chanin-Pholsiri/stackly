export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="px-6 py-10" style={{ background: 'var(--fg)', borderTop: '1px solid rgba(255,255,255,0.05)' }}>
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
        <a href="#" className="text-xl font-bold tracking-tight" style={{ color: '#f8fafc' }}>
          Stack<span style={{ color: 'var(--accent)' }}>ly</span>
        </a>
        <p className="text-xs" style={{ color: 'rgba(255,255,255,0.25)' }}>
          © {year} Stackly. All rights reserved.
        </p>
        <div className="flex items-center gap-6">
          {['GitHub', 'Twitter', 'LinkedIn'].map(s => (
            <a key={s} href="#" className="text-xs transition-opacity hover:opacity-60" style={{ color: 'rgba(255,255,255,0.3)' }}>
              {s}
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
