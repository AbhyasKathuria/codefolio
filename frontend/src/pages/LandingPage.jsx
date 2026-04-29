import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';

export default function LandingPage() {
  return (
    <>
      <Helmet>
        <title>CodeFolio — Portfolio Builder for Developers</title>
        <meta name="description" content="Build a stunning developer portfolio in minutes. No CSS headaches. Just your work, beautifully presented." />
      </Helmet>

      <div style={{ minHeight: '100vh', background: 'var(--bg-primary)', display: 'flex', flexDirection: 'column' }}>
        {/* Nav */}
        <nav style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '20px 48px', borderBottom: '1px solid var(--border)' }}>
          <span style={{ fontFamily: 'var(--font-display)', fontSize: 20, fontWeight: 700, color: 'var(--accent)' }}>CodeFolio</span>
          <div style={{ display: 'flex', gap: 12 }}>
            <Link to="/login" className="btn btn-ghost" style={{ padding: '8px 16px' }}>Login</Link>
            <Link to="/register" className="btn btn-primary" style={{ padding: '8px 16px' }}>Get Started</Link>
          </div>
        </nav>

        {/* Hero */}
        <main style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '80px 24px', textAlign: 'center' }}>
          <span className="badge badge-accent" style={{ marginBottom: 24 }}>Free for developers</span>
          <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(40px, 7vw, 88px)', fontWeight: 800, lineHeight: 1.05, maxWidth: 800, marginBottom: 24 }}>
            Your portfolio,<br /><span style={{ color: 'var(--accent)' }}>in minutes.</span>
          </h1>
          <p style={{ fontSize: 18, color: 'var(--text-secondary)', maxWidth: 480, lineHeight: 1.7, marginBottom: 40 }}>
            Stop procrastinating. Paste your GitHub links, pick a theme, get a shareable URL. No CSS. No deployment headaches.
          </p>
          <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', justifyContent: 'center' }}>
            <Link to="/register" className="btn btn-primary" style={{ padding: '14px 32px', fontSize: 16 }}>Build my portfolio →</Link>
            <a href="/demo" className="btn btn-ghost" style={{ padding: '14px 32px', fontSize: 16 }}>See examples</a>
          </div>

          {/* Features row */}
          <div style={{ display: 'flex', gap: 32, marginTop: 80, flexWrap: 'wrap', justifyContent: 'center' }}>
            {[
              { label: '3 Templates', desc: 'Minimalist · Cyberpunk · Corporate' },
              { label: 'Vanity URLs', desc: 'codefolio.dev/yourname' },
              { label: 'Contact Form', desc: 'Built-in, no spam, no exposure' },
              { label: 'SEO Ready', desc: 'Dynamic meta tags out of the box' },
            ].map(f => (
              <div key={f.label} style={{ textAlign: 'center', minWidth: 140 }}>
                <div style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 15, color: 'var(--text-primary)', marginBottom: 4 }}>{f.label}</div>
                <div style={{ fontSize: 12, color: 'var(--text-muted)', fontFamily: 'var(--font-mono)' }}>{f.desc}</div>
              </div>
            ))}
          </div>
        </main>

        <footer style={{ textAlign: 'center', padding: '24px', borderTop: '1px solid var(--border)', fontSize: 13, color: 'var(--text-muted)', fontFamily: 'var(--font-mono)' }}>
          © 2024 CodeFolio. Built for developers, by developers.
        </footer>
      </div>
    </>
  );
}
