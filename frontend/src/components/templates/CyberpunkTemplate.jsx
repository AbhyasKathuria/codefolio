import { Github, Linkedin, Twitter, Globe, MapPin, ExternalLink, Terminal, Star } from 'lucide-react';
import ContactFormWidget from '../shared/ContactFormWidget';

export default function CyberpunkTemplate({ data, isPreview }) {
  const { profile = {}, projects = [], skills = [] } = data;
  const { name, tagline, bio, location, avatar, resumeUrl, socialLinks = {}, openToWork } = profile;

  const skillsByCategory = skills.reduce((acc, sk) => {
    if (!acc[sk.category]) acc[sk.category] = [];
    acc[sk.category].push(sk);
    return acc;
  }, {});

  const root = { fontFamily: "'DM Sans', sans-serif", background: '#080808', minHeight: '100vh', color: '#f0f0f0' };
  const neon = '#00ff88';
  const dim = 'rgba(0,255,136,0.12)';
  const border = 'rgba(0,255,136,0.2)';

  return (
    <div style={root}>
      {/* Glowing top border */}
      <div style={{ height: 2, background: `linear-gradient(90deg, transparent, ${neon}, transparent)` }} />

      <div style={{ maxWidth: 800, margin: '0 auto', padding: '60px 24px' }}>

        {/* Header */}
        <header style={{ marginBottom: 64 }}>
          <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: 24 }}>
            <div style={{ flex: 1 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 16 }}>
                <Terminal size={14} style={{ color: neon }} />
                <span style={{ fontFamily: "'DM Mono', monospace", fontSize: 12, color: neon }}>
                  {`> portfolio.init("${data.username || 'user'}")`}
                </span>
              </div>
              {openToWork && (
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6, padding: '4px 12px', background: 'rgba(0,255,136,0.08)', border: `1px solid ${border}`, borderRadius: 20, fontSize: 11, color: neon, fontFamily: "'DM Mono', monospace", marginBottom: 16 }}>
                  <span style={{ width: 6, height: 6, borderRadius: '50%', background: neon, display: 'inline-block', animation: 'blink 1.5s infinite' }} />
                  OPEN_TO_WORK
                </span>
              )}
              <h1 style={{ fontFamily: "'Syne', sans-serif", fontSize: 52, fontWeight: 800, lineHeight: 1.05, marginBottom: 12, color: '#f0f0f0' }}>
                {name || 'Your Name'}
              </h1>
              {tagline && (
                <p style={{ fontSize: 16, color: neon, fontFamily: "'DM Mono', monospace", marginBottom: 16, opacity: 0.9 }}>
                  // {tagline}
                </p>
              )}
              {bio && <p style={{ fontSize: 15, color: '#888', lineHeight: 1.8, maxWidth: 520 }}>{bio}</p>}
            </div>
            {avatar && (
              <div style={{ marginLeft: 32, flexShrink: 0 }}>
                <div style={{ width: 88, height: 88, borderRadius: 6, border: `1px solid ${border}`, overflow: 'hidden', boxShadow: `0 0 20px ${dim}` }}>
                  <img src={avatar} alt={name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                </div>
              </div>
            )}
          </div>

          <div style={{ display: 'flex', gap: 16, alignItems: 'center', flexWrap: 'wrap', marginBottom: 20 }}>
            {location && <span style={{ display: 'flex', alignItems: 'center', gap: 4, fontSize: 12, color: '#555', fontFamily: "'DM Mono', monospace" }}><MapPin size={12} />{location}</span>}
            <div style={{ display: 'flex', gap: 14 }}>
              {socialLinks.github && <a href={socialLinks.github} style={{ color: '#555', transition: 'color 0.2s', display: 'flex' }} target="_blank" rel="noreferrer" onMouseOver={e => e.currentTarget.style.color = neon} onMouseOut={e => e.currentTarget.style.color = '#555'}><Github size={17} /></a>}
              {socialLinks.linkedin && <a href={socialLinks.linkedin} style={{ color: '#555', display: 'flex' }} target="_blank" rel="noreferrer"><Linkedin size={17} /></a>}
              {socialLinks.twitter && <a href={socialLinks.twitter} style={{ color: '#555', display: 'flex' }} target="_blank" rel="noreferrer"><Twitter size={17} /></a>}
              {socialLinks.website && <a href={socialLinks.website} style={{ color: '#555', display: 'flex' }} target="_blank" rel="noreferrer"><Globe size={17} /></a>}
            </div>
          </div>

          <div style={{ display: 'flex', gap: 12 }}>
            {resumeUrl && (
              <a href={resumeUrl} target="_blank" rel="noreferrer" style={{ padding: '10px 24px', background: neon, color: '#000', borderRadius: 4, fontSize: 13, fontWeight: 700, textDecoration: 'none', fontFamily: "'DM Mono', monospace" }}>
                $ get_resume
              </a>
            )}
            {!isPreview && (
              <a href="#contact" style={{ padding: '10px 24px', background: 'transparent', color: neon, border: `1px solid ${border}`, borderRadius: 4, fontSize: 13, textDecoration: 'none', fontFamily: "'DM Mono', monospace" }}>
                $ contact_me
              </a>
            )}
          </div>
        </header>

        {/* Projects */}
        {projects.length > 0 && (
          <section style={{ marginBottom: 56 }}>
            <h2 style={{ fontFamily: "'DM Mono', monospace", fontSize: 12, color: neon, marginBottom: 24, display: 'flex', alignItems: 'center', gap: 8 }}>
              <span style={{ opacity: 0.5 }}>{'>'}</span> PROJECTS.map(p =&gt; p.render())
            </h2>
            {projects.map((p, i) => (
              <div key={p._id || i} style={{ padding: '24px', border: `1px solid #1a1a1a`, borderLeft: `3px solid ${neon}`, borderRadius: 4, marginBottom: 16, background: '#0d0d0d', transition: 'border-color 0.2s' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                  <h3 style={{ fontFamily: "'Syne', sans-serif", fontSize: 18, fontWeight: 700, marginBottom: 8 }}>
                    {p.featured && <Star size={13} style={{ color: '#ffaa00', fill: '#ffaa00', marginRight: 6, verticalAlign: 'middle' }} />}
                    {p.title}
                  </h3>
                </div>
                <p style={{ fontSize: 14, color: '#666', lineHeight: 1.7, marginBottom: 14 }}>{p.description}</p>
                <div style={{ marginBottom: 14 }}>
                  {p.techStack?.map(t => (
                    <span key={t} style={{ display: 'inline-flex', padding: '2px 10px', background: dim, border: `1px solid ${border}`, borderRadius: 3, fontSize: 11, color: neon, fontFamily: "'DM Mono', monospace", marginRight: 6, marginBottom: 6 }}>{t}</span>
                  ))}
                </div>
                {(p.repoLink || p.liveLink) && (
                  <div style={{ display: 'flex', gap: 16 }}>
                    {p.repoLink && <a href={p.repoLink} target="_blank" rel="noreferrer" style={{ fontSize: 12, color: '#555', display: 'flex', alignItems: 'center', gap: 4, textDecoration: 'none', fontFamily: "'DM Mono', monospace" }}><Github size={12} /> repo</a>}
                    {p.liveLink && <a href={p.liveLink} target="_blank" rel="noreferrer" style={{ fontSize: 12, color: '#555', display: 'flex', alignItems: 'center', gap: 4, textDecoration: 'none', fontFamily: "'DM Mono', monospace" }}><ExternalLink size={12} /> live</a>}
                  </div>
                )}
              </div>
            ))}
          </section>
        )}

        {/* Skills */}
        {skills.length > 0 && (
          <section style={{ marginBottom: 56 }}>
            <h2 style={{ fontFamily: "'DM Mono', monospace", fontSize: 12, color: neon, marginBottom: 24, display: 'flex', alignItems: 'center', gap: 8 }}>
              <span style={{ opacity: 0.5 }}>{'>'}</span> SKILLS.categorized()
            </h2>
            {Object.entries(skillsByCategory).map(([cat, catSkills]) => (
              <div key={cat} style={{ marginBottom: 20 }}>
                <p style={{ fontSize: 11, color: '#444', marginBottom: 10, fontFamily: "'DM Mono', monospace", textTransform: 'uppercase', letterSpacing: '0.08em' }}>{cat}</p>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                  {catSkills.map(sk => (
                    <span key={sk.name} style={{ padding: '6px 14px', background: '#111', border: '1px solid #222', borderRadius: 4, fontSize: 13, color: '#ccc', fontFamily: "'DM Mono', monospace" }}>
                      {sk.name}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </section>
        )}

        {/* Contact */}
        {!isPreview && (
          <section style={{ marginBottom: 56, paddingTop: 40, borderTop: '1px solid #1a1a1a' }} id="contact">
            <h2 style={{ fontFamily: "'DM Mono', monospace", fontSize: 12, color: neon, marginBottom: 24 }}>
              <span style={{ opacity: 0.5 }}>{'>'}</span> CONTACT.sendMessage()
            </h2>
            <ContactFormWidget username={data.username} theme="dark" />
          </section>
        )}
      </div>

      <style>{`@keyframes blink { 0%,100%{opacity:1} 50%{opacity:0.3} }`}</style>
    </div>
  );
}
