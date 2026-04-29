import { Github, Linkedin, Twitter, Globe, MapPin, ExternalLink, Mail, Star } from 'lucide-react';
import ContactFormWidget from '../shared/ContactFormWidget';

const s = {
  root: { fontFamily: "'DM Sans', sans-serif", background: '#fafafa', minHeight: '100vh', color: '#111' },
  container: { maxWidth: 760, margin: '0 auto', padding: '60px 24px' },
  name: { fontFamily: "'Syne', sans-serif", fontSize: 48, fontWeight: 800, color: '#111', lineHeight: 1.1, marginBottom: 8 },
  tagline: { fontSize: 18, color: '#555', marginBottom: 12 },
  bio: { fontSize: 15, color: '#666', lineHeight: 1.8, maxWidth: 560, marginBottom: 20 },
  sectionTitle: { fontFamily: "'Syne', sans-serif", fontSize: 12, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.1em', color: '#999', marginBottom: 24, paddingBottom: 8, borderBottom: '1px solid #e8e8e8' },
  section: { marginBottom: 52 },
  projectCard: { padding: '24px', border: '1px solid #e8e8e8', borderRadius: 10, marginBottom: 16, background: '#fff' },
  projectTitle: { fontFamily: "'Syne', sans-serif", fontSize: 18, fontWeight: 700, marginBottom: 8 },
  projectDesc: { fontSize: 14, color: '#666', lineHeight: 1.7, marginBottom: 12 },
  techTag: { display: 'inline-flex', padding: '3px 10px', background: '#f0f0f0', borderRadius: 20, fontSize: 11, color: '#555', fontFamily: "'DM Mono', monospace", marginRight: 6, marginBottom: 6 },
  projectLink: { fontSize: 12, color: '#888', display: 'flex', alignItems: 'center', gap: 4, textDecoration: 'none' },
  skillPill: { padding: '6px 14px', borderRadius: 20, fontSize: 13, border: '1px solid #e0e0e0', background: '#fff', color: '#333' },
  openBadge: { display: 'inline-flex', alignItems: 'center', gap: 6, padding: '4px 12px', background: '#f0fdf4', border: '1px solid #bbf7d0', borderRadius: 20, fontSize: 12, color: '#15803d', fontWeight: 500 },
};

export default function MinimalistTemplate({ data, isPreview }) {
  const { profile = {}, projects = [], skills = [] } = data;
  const { name, tagline, bio, location, avatar, resumeUrl, socialLinks = {}, openToWork } = profile;

  const skillsByCategory = skills.reduce((acc, sk) => {
    if (!acc[sk.category]) acc[sk.category] = [];
    acc[sk.category].push(sk);
    return acc;
  }, {});

  return (
    <div style={s.root}>
      <div style={s.container}>
        {/* Header */}
        <header style={{ marginBottom: 56 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 20 }}>
            <div style={{ flex: 1 }}>
              {openToWork && (
                <div style={{ ...s.openBadge, marginBottom: 16 }}>
                  <span style={{ width: 6, height: 6, borderRadius: '50%', background: '#22c55e', display: 'inline-block' }} />
                  Open to work
                </div>
              )}
              <h1 style={s.name}>{name || 'Your Name'}</h1>
              {tagline && <p style={s.tagline}>{tagline}</p>}
              {bio && <p style={s.bio}>{bio}</p>}
            </div>
            {avatar && <img src={avatar} alt={name} style={{ width: 80, height: 80, borderRadius: '50%', objectFit: 'cover', marginLeft: 24, flexShrink: 0 }} />}
          </div>
          <div style={{ display: 'flex', gap: 16, alignItems: 'center', flexWrap: 'wrap', marginBottom: 20 }}>
            {location && <span style={{ display: 'flex', alignItems: 'center', gap: 4, fontSize: 13, color: '#888' }}><MapPin size={13} />{location}</span>}
            <div style={{ display: 'flex', gap: 12 }}>
              {socialLinks.github && <a href={socialLinks.github} style={{ color: '#888', display: 'flex' }} target="_blank" rel="noreferrer"><Github size={18} /></a>}
              {socialLinks.linkedin && <a href={socialLinks.linkedin} style={{ color: '#888', display: 'flex' }} target="_blank" rel="noreferrer"><Linkedin size={18} /></a>}
              {socialLinks.twitter && <a href={socialLinks.twitter} style={{ color: '#888', display: 'flex' }} target="_blank" rel="noreferrer"><Twitter size={18} /></a>}
              {socialLinks.website && <a href={socialLinks.website} style={{ color: '#888', display: 'flex' }} target="_blank" rel="noreferrer"><Globe size={18} /></a>}
            </div>
          </div>
          <div style={{ display: 'flex', gap: 12 }}>
            {resumeUrl && <a href={resumeUrl} target="_blank" rel="noreferrer" style={{ padding: '10px 22px', background: '#111', color: '#fff', borderRadius: 6, fontSize: 14, fontWeight: 500, textDecoration: 'none' }}>Download Resume</a>}
            {!isPreview && <a href="#contact" style={{ padding: '10px 22px', background: 'transparent', color: '#111', border: '1px solid #ddd', borderRadius: 6, fontSize: 14, textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: 6 }}><Mail size={14} />Get in touch</a>}
          </div>
        </header>

        {/* Projects */}
        {projects.length > 0 && (
          <section style={s.section}>
            <h2 style={s.sectionTitle}>Projects</h2>
            {projects.map((p, i) => (
              <div key={p._id || i} style={s.projectCard}>
                <h3 style={s.projectTitle}>
                  {p.featured && <Star size={14} style={{ color: '#f59e0b', fill: '#f59e0b', marginRight: 6, verticalAlign: 'middle' }} />}
                  {p.title}
                </h3>
                <p style={s.projectDesc}>{p.description}</p>
                <div>{p.techStack?.map(t => <span key={t} style={s.techTag}>{t}</span>)}</div>
                {(p.repoLink || p.liveLink) && (
                  <div style={{ display: 'flex', gap: 12, marginTop: 12 }}>
                    {p.repoLink && <a href={p.repoLink} target="_blank" rel="noreferrer" style={s.projectLink}><Github size={12} />Repository</a>}
                    {p.liveLink && <a href={p.liveLink} target="_blank" rel="noreferrer" style={s.projectLink}><ExternalLink size={12} />Live demo</a>}
                  </div>
                )}
              </div>
            ))}
          </section>
        )}

        {/* Skills */}
        {skills.length > 0 && (
          <section style={s.section}>
            <h2 style={s.sectionTitle}>Skills</h2>
            {Object.entries(skillsByCategory).map(([cat, catSkills]) => (
              <div key={cat} style={{ marginBottom: 20 }}>
                <p style={{ fontSize: 12, color: '#aaa', marginBottom: 10, fontFamily: "'DM Mono', monospace" }}>{cat}</p>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                  {catSkills.map(sk => <span key={sk.name} style={s.skillPill}>{sk.name}</span>)}
                </div>
              </div>
            ))}
          </section>
        )}

        {/* Contact */}
        {!isPreview && (
          <section style={{ ...s.section, paddingTop: 40, borderTop: '1px solid #e8e8e8' }} id="contact">
            <h2 style={s.sectionTitle}>Contact</h2>
            <ContactFormWidget username={data.username} theme="light" />
          </section>
        )}
      </div>
    </div>
  );
}
