import { useState } from 'react';
import api from '../../utils/api';

export default function ContactFormWidget({ username, theme = 'light' }) {
  const [form, setForm] = useState({ senderName: '', senderEmail: '', message: '' });
  const [status, setStatus] = useState('idle'); // idle | loading | success | error

  const isDark = theme === 'dark';
  const colors = {
    bg: isDark ? '#1a1a1a' : '#f8f8f8',
    border: isDark ? '#2a2a2a' : '#e8e8e8',
    text: isDark ? '#f0f0f0' : '#111',
    subtext: isDark ? '#888' : '#666',
    inputBg: isDark ? '#111' : '#fff',
    inputBorder: isDark ? '#333' : '#ddd',
    btnBg: isDark ? '#00ff88' : '#111',
    btnColor: isDark ? '#000' : '#fff',
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('loading');
    try {
      await api.post(`/contact/${username}`, form);
      setStatus('success');
      setForm({ senderName: '', senderEmail: '', message: '' });
    } catch {
      setStatus('error');
    }
  };

  if (status === 'success') {
    return (
      <div style={{ padding: 24, background: colors.bg, border: `1px solid ${colors.border}`, borderRadius: 10, textAlign: 'center' }}>
        <div style={{ fontSize: 32, marginBottom: 8 }}>✓</div>
        <p style={{ color: colors.text, fontWeight: 600, marginBottom: 4 }}>Message sent!</p>
        <p style={{ color: colors.subtext, fontSize: 14 }}>I'll get back to you soon.</p>
        <button onClick={() => setStatus('idle')} style={{ marginTop: 16, background: 'none', border: `1px solid ${colors.inputBorder}`, color: colors.subtext, padding: '8px 20px', borderRadius: 6, cursor: 'pointer', fontSize: 13 }}>
          Send another
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 14, maxWidth: 480 }}>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
        <div>
          <label style={{ fontSize: 12, color: colors.subtext, display: 'block', marginBottom: 6 }}>Name</label>
          <input
            required
            placeholder="Your name"
            value={form.senderName}
            onChange={e => setForm(p => ({ ...p, senderName: e.target.value }))}
            style={{ background: colors.inputBg, border: `1px solid ${colors.inputBorder}`, color: colors.text, padding: '10px 14px', borderRadius: 6, fontSize: 14, width: '100%', outline: 'none', fontFamily: 'inherit' }}
          />
        </div>
        <div>
          <label style={{ fontSize: 12, color: colors.subtext, display: 'block', marginBottom: 6 }}>Email</label>
          <input
            required type="email"
            placeholder="you@example.com"
            value={form.senderEmail}
            onChange={e => setForm(p => ({ ...p, senderEmail: e.target.value }))}
            style={{ background: colors.inputBg, border: `1px solid ${colors.inputBorder}`, color: colors.text, padding: '10px 14px', borderRadius: 6, fontSize: 14, width: '100%', outline: 'none', fontFamily: 'inherit' }}
          />
        </div>
      </div>
      <div>
        <label style={{ fontSize: 12, color: colors.subtext, display: 'block', marginBottom: 6 }}>Message</label>
        <textarea
          required rows={5} placeholder="What's on your mind?"
          value={form.message}
          onChange={e => setForm(p => ({ ...p, message: e.target.value }))}
          style={{ background: colors.inputBg, border: `1px solid ${colors.inputBorder}`, color: colors.text, padding: '10px 14px', borderRadius: 6, fontSize: 14, width: '100%', outline: 'none', fontFamily: 'inherit', resize: 'vertical' }}
        />
      </div>
      {status === 'error' && <p style={{ color: '#ef4444', fontSize: 13 }}>Failed to send. Please try again.</p>}
      <button type="submit" disabled={status === 'loading'} style={{ padding: '12px 24px', background: colors.btnBg, color: colors.btnColor, border: 'none', borderRadius: 6, fontSize: 14, fontWeight: 600, cursor: 'pointer', alignSelf: 'flex-start', fontFamily: 'inherit', opacity: status === 'loading' ? 0.7 : 1 }}>
        {status === 'loading' ? 'Sending...' : 'Send message'}
      </button>
    </form>
  );
}
