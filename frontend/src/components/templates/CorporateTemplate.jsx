import { Github, Linkedin, Twitter, Globe, MapPin, ExternalLink, Mail, Star, Download } from 'lucide-react';
import ContactFormWidget from '../shared/ContactFormWidget';

export default function CorporateTemplate({ data, isPreview }) {
  const { profile = {}, projects = [], skills = [] } = data;
  const { name, tagline, bio, location, avatar, resumeUrl, socialLinks = {}, openToWork } = profile;

  const skillsByCategory = skills.reduce((acc, sk) => {
    if (!acc[sk.category]) acc[sk.category] = [];
    acc[sk.category].push(sk);
    return acc;
  }, {});

  const blue = '#2563eb';
  const lightBlue = '#eff6ff';
  const borderBlue = '#bfdbfe';

  return (
    <div style={{ fontFamily: "'DM Sans', sans-serif", background: '#f8fafc', minHeight: '100vh', color: '#1e293b' }}>

      {/* Top accent bar */}
      <div style={{ height: 4, background: `linear-gradient(90deg, ${blue}, #60a5fa)` }} />

      {/* Nav bar */}
      <nav style={{ background: '#fff', borderBottom: '1px solid #e2e8f0', padding: '0 40px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: 56 }}>
        <span style={{ fontFamily: "'Syne', sans-serif", fontWeight: 700, fontSize: 16, color: blue }}>
          {name?.split(' ')[0] || 'Portfolio'}
        </span>
        <div style={{ display: 'flex', gap: 24, fontSize: 13, color: '#64748b' }}>
          <a href="#projects" style={{ textDecoration: 'none', color: 'inherit' }}>Projects</a>
          <a href="#skills" style={{ textDecoration: 'none', color: 'inherit' }}>Skills</a>
          {!isPreview && <a href="#contact" style={{ textDecoration: 'none', color: 'inherit' }}>Contact</a>}
        </div>
      </nav>

      {/* Hero */}
      <div style={{ background: '#fff', borderBottom: '1px solid #e2e8f0', padding: '64px 40px' }}>
        <div style={{ maxWidth: 800, margin: '0 auto', display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: 40 }}>
          <div style={{ flex: 1 }}>
            {openToWork && (
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6, padding: '4px 14px', background: '#f0fdf4', border: '1px solid #bbf7d0', borderRadius: 20, fontSize: 12, color: '#15803d', fontWeight: 500, marginBottom: 20 }}>
                <span style={{ width: 6, height: 6, borderRadius: '50%', background: '#22c55e', display: 'inline-block' }} />
                Available for opportunities
              </span>
            )}
            <h1 style={{ fontFamily: "'Syne', sans-serif", fontSize: 44, fontWeight: 800, lineHeight: 1.1, marginBottom: 12, color: '#0f172a' }}>
              {name || 'Your Name'}
            </h1>
            {tagline && (
              <p style={{ fontSize: 18, color: blue, fontWeight: 500, marginBottom: 16 }}>{tagline}</p>
            )}
            {bio && (
              <p style={{ fontSize: 15, color: '#475569', lineHeight: 1.8, maxWidth: 520, marginBottom: 28 }}>{bio}</p>
            )}

            <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', marginBottom: 24 }}>
              {resumeUrl && (
                <a href={resumeUrl} target="_blank" rel="noreferrer" style={{ padding: '10px 24px', background: blue, color: '#fff', borderRadius: 6, fontSize: 14, fontWeight: 600, textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                  <Download size={14} /> Download Resume
                </a>
              )}
              {!isPreview && (
                <a href="#contact" style={{ padding: '10px 24px', background: 'transparent', color: blue, border: `1px solid ${borderBlue}`, borderRadius: 6, fontSize: 14, fontWeight: 500, textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                  <Mail size={14} /> Contact Me
                </a>
              )}
            </div>

            <div style={{ display: 'flex', gap: 16, alignItems: 'center', flexWrap: 'wrap' }}>
              {location && <span style={{ display: 'flex', alignItems: 'center', gap: 4, fontSize: 13, color: '#94a3b8' }}><MapPin size={13} />{location}</span>}
              <div style={{ display: 'flex', gap: 12 }}>
                {socialLinks.github && <a href={socialLinks.github} style={{ color: '#94a3b8', display: 'flex' }} target="_blank" rel="noreferrer"><Github size={18} /></a>}
                {socialLinks.linkedin && <a href={socialLinks.linkedin} style={{ color: '#94a3b8', display: 'flex' }} target="_blank" rel="noreferrer"><Linkedin size={18} /></a>}
                {socialLinks.twitter && <a href={socialLinks.twitter} style={{ color: '#94a3b8', display: 'flex' }} target="_blank" rel="noreferrer"><Twitter size={18} /></a>}
                {socialLinks.website && <a href={socialLinks.website} style={{ color: '#94a3b8', display: 'flex' }} target="_blank" rel="noreferrer"><Globe size={18} /></a>}
              </div>
            </div>
          </div>

          {avatar && (
            <div style={{ flexShrink: 0 }}>
              <img src={avatar} alt={name} style={{ width: 120, height: 120, borderRadius: 12, objectFit: 'cover', border: '3px solid #fff', boxShadow: '0 4px 24px rgba(37,99,235,0.12)' }} />
            </div>
          )}
        </div>
      </div>

      {/* Main content */}
      <div style={{ maxWidth: 800, margin: '0 auto', padding: '48px 40px' }}>

        {/* Projects */}
        {projects.length > 0 && (
          <section style={{ marginBottom: 56 }} id="projects">
            <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 28 }}>
              <h2 style={{ fontFamily: "'Syne', sans-serif", fontSize: 22, fontWeight: 700, color: '#0f172a' }}>Projects</h2>
              <span style={{ padding: '2px 10px', background: lightBlue, color: blue, borderRadius: 20, fontSize: 12, fontWeight: 600 }}>{projects.length}</span>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(340px, 1fr))', gap: 16 }}>
              {projects.map((p, i) => (
                <div key={p._id || i} style={{ background: '#fff', border: '1px solid #e2e8f0', borderRadius: 10, padding: '24px', transition: 'box-shadow 0.2s', position: 'relative', overflow: 'hidden' }}>
                  {p.featured && (
                    <div style={{ position: 'absolute', top: 0, right: 0, background: blue, color: '#fff', fontSize: 10, fontWeight: 700, padding: '4px 10px', borderBottomLeftRadius: 8 }}>
                      FEATURED
                    </div>
                  )}
                  {p.screenshot && (
                    <img src={p.screenshot} alt={p.title} style={{ width: '100%', height: 140, objectFit: 'cover', borderRadius: 6, marginBottom: 16, border: '1px solid #f1f5f9' }} />
                  )}
                  <h3 style={{ fontFamily: "'Syne', sans-serif", fontSize: 16, fontWeight: 700, marginBottom: 8, color: '#0f172a' }}>{p.title}</h3>
                  <p style={{ fontSize: 13, color: '#64748b', lineHeight: 1.7, marginBottom: 14 }}>{p.description}</p>
                  <div style={{ marginBottom: 14, display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                    {p.techStack?.map(t => (
                      <span key={t} style={{ padding: '2px 10px', background: lightBlue, color: blue, borderRadius: 20, fontSize: 11, fontWeight: 500 }}>{t}</span>
                    ))}
                  </div>
                  {(p.repoLink || p.liveLink) && (
                    <div style={{ display: 'flex', gap: 12, paddingTop: 12, borderTop: '1px solid #f1f5f9' }}>
                      {p.repoLink && <a href={p.repoLink} target="_blank" rel="noreferrer" style={{ fontSize: 12, color: '#94a3b8', display: 'flex', alignItems: 'center', gap: 4, textDecoration: 'none' }}><Github size={12} /> GitHub</a>}
                      {p.liveLink && <a href={p.liveLink} target="_blank" rel="noreferrer" style={{ fontSize: 12, color: blue, display: 'flex', alignItems: 'center', gap: 4, textDecoration: 'none', fontWeight: 500 }}><ExternalLink size={12} /> Live Demo</a>}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Skills */}
        {skills.length > 0 && (
          <section style={{ marginBottom: 56 }} id="skills">
            <h2 style={{ fontFamily: "'Syne', sans-serif", fontSize: 22, fontWeight: 700, color: '#0f172a', marginBottom: 28 }}>Skills</h2>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: 20 }}>
              {Object.entries(skillsByCategory).map(([cat, catSkills]) => (
                <div key={cat} style={{ background: '#fff', border: '1px solid #e2e8f0', borderRadius: 10, padding: '20px' }}>
                  <p style={{ fontSize: 11, fontWeight: 700, color: blue, textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: 14 }}>{cat}</p>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                    {catSkills.map(sk => (
                      <span key={sk.name} style={{ padding: '4px 12px', background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: 20, fontSize: 12, color: '#475569' }}>{sk.name}</span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Contact */}
        {!isPreview && (
          <section style={{ marginBottom: 56 }} id="contact">
            <h2 style={{ fontFamily: "'Syne', sans-serif", fontSize: 22, fontWeight: 700, color: '#0f172a', marginBottom: 8 }}>Get In Touch</h2>
            <p style={{ fontSize: 14, color: '#64748b', marginBottom: 28 }}>Have a project in mind or want to connect? Send me a message.</p>
            <div style={{ background: '#fff', border: '1px solid #e2e8f0', borderRadius: 12, padding: 32 }}>
              <ContactFormWidget username={data.username} theme="light" />
            </div>
          </section>
        )}
      </div>

      {/* Footer */}
      <div style={{ background: '#fff', borderTop: '1px solid #e2e8f0', padding: '20px 40px', textAlign: 'center', fontSize: 12, color: '#94a3b8' }}>
        Built with <span style={{ color: blue }}>CodeFolio</span> · {name}
      </div>
    </div>
  );
}
