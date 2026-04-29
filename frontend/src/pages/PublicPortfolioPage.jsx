import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import api from '../utils/api';
import MinimalistTemplate from '../components/templates/MinimalistTemplate';
import CyberpunkTemplate from '../components/templates/CyberpunkTemplate';
import CorporateTemplate from '../components/templates/CorporateTemplate';

// THE core template engine mapping
const templateMap = {
  minimalist: MinimalistTemplate,
  cyberpunk: CyberpunkTemplate,
  corporate: CorporateTemplate,
};

export default function PublicPortfolioPage() {
  const { username } = useParams();
  const [portfolio, setPortfolio] = useState(null);
  const [status, setStatus] = useState('loading'); // loading | found | notfound | error

  useEffect(() => {
    const fetchPortfolio = async () => {
      try {
        setStatus('loading');
        const res = await api.get(`/portfolio/${username}`);
        setPortfolio(res.data.portfolio);
        setStatus('found');
      } catch (err) {
        if (err.response?.status === 404) setStatus('notfound');
        else setStatus('error');
      }
    };
    if (username) fetchPortfolio();
  }, [username]);

  // Loading state
  if (status === 'loading') {
    return (
      <div style={{ minHeight: '100vh', background: '#080808', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <div style={{ textAlign: 'center' }}>
          <div style={{ width: 32, height: 32, border: '2px solid #1a1a1a', borderTop: '2px solid #00ff88', borderRadius: '50%', animation: 'spin 0.8s linear infinite', margin: '0 auto 16px' }} />
          <p style={{ fontFamily: "'DM Mono', monospace", fontSize: 13, color: '#555' }}>loading @{username}...</p>
        </div>
        <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
      </div>
    );
  }

  // 404
  if (status === 'notfound') {
    return (
      <>
        <Helmet>
          <title>@{username} — Not Found · CodeFolio</title>
        </Helmet>
        <div style={{ minHeight: '100vh', background: '#080808', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: "'DM Sans', sans-serif" }}>
          <div style={{ textAlign: 'center', maxWidth: 400 }}>
            <p style={{ fontFamily: "'DM Mono', monospace", fontSize: 13, color: '#00ff88', marginBottom: 16 }}>404</p>
            <h1 style={{ fontFamily: "'Syne', sans-serif", fontSize: 32, fontWeight: 800, color: '#f0f0f0', marginBottom: 12 }}>
              @{username} not found
            </h1>
            <p style={{ color: '#555', fontSize: 15, marginBottom: 32 }}>
              This portfolio doesn't exist yet. Maybe they haven't built it.
            </p>
            <Link to="/" style={{ padding: '10px 24px', background: '#00ff88', color: '#000', borderRadius: 6, fontSize: 14, fontWeight: 600, textDecoration: 'none' }}>
              Build yours →
            </Link>
          </div>
        </div>
      </>
    );
  }

  // Error
  if (status === 'error') {
    return (
      <div style={{ minHeight: '100vh', background: '#080808', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <div style={{ textAlign: 'center' }}>
          <p style={{ fontFamily: "'DM Mono', monospace", fontSize: 13, color: '#ff4444', marginBottom: 8 }}>something went wrong</p>
          <button onClick={() => window.location.reload()} style={{ color: '#555', background: 'none', border: '1px solid #333', padding: '8px 20px', borderRadius: 6, cursor: 'pointer', fontSize: 13, fontFamily: 'inherit' }}>
            Try again
          </button>
        </div>
      </div>
    );
  }

  // Render portfolio — this is the template engine
  const PortfolioLayout = templateMap[portfolio.templateId] || MinimalistTemplate;

  const pageTitle = portfolio.profile?.name
    ? `${portfolio.profile.name} — Portfolio`
    : `@${portfolio.username} — Portfolio`;

  const pageDescription = portfolio.profile?.bio
    || portfolio.profile?.tagline
    || `Check out ${portfolio.profile?.name || portfolio.username}'s developer portfolio on CodeFolio.`;

  return (
    <>
      {/* SEO — React Helmet dynamically sets title + meta per user */}
      <Helmet>
        <title>{pageTitle}</title>
        <meta name="description" content={pageDescription} />
        <meta property="og:title" content={pageTitle} />
        <meta property="og:description" content={pageDescription} />
        {portfolio.profile?.avatar && <meta property="og:image" content={portfolio.profile.avatar} />}
        <meta property="og:type" content="profile" />
        <meta name="twitter:card" content="summary" />
        <meta name="twitter:title" content={pageTitle} />
        <meta name="twitter:description" content={pageDescription} />
        <link rel="canonical" href={`https://codefolio.dev/${portfolio.username}`} />
      </Helmet>

      {/* Render the chosen template with portfolio data */}
      <PortfolioLayout data={portfolio} isPreview={false} />
    </>
  );
}
