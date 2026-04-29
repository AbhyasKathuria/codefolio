import { useState } from 'react';
import toast from 'react-hot-toast';
import { useAuth } from '../../context/AuthContext';
import api from '../../utils/api';
import { Check } from 'lucide-react';

const TEMPLATES = [
  {
    id: 'minimalist',
    name: 'Minimalist',
    desc: 'Clean, white-space driven. Lets your work speak.',
    colors: ['#ffffff', '#f5f5f5', '#111111'],
    accent: '#111111',
  },
  {
    id: 'cyberpunk',
    name: 'Cyberpunk',
    desc: 'Dark, neon-accented. Built for night owls.',
    colors: ['#080808', '#0f0f0f', '#00ff88'],
    accent: '#00ff88',
  },
  {
    id: 'corporate',
    name: 'Corporate',
    desc: 'Professional blue tones. Interview-ready.',
    colors: ['#f8fafc', '#e2e8f0', '#2563eb'],
    accent: '#2563eb',
  },
];

export default function TemplateSelector() {
  const { user, updateUser } = useAuth();
  const [selected, setSelected] = useState(user?.templateId || 'minimalist');
  const [saving, setSaving] = useState(false);

  const saveTemplate = async () => {
    setSaving(true);
    try {
      await api.put('/user/template', { templateId: selected });
      updateUser({ ...user, templateId: selected });
      toast.success('Theme applied!');
    } catch {
      toast.error('Failed to apply theme');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div>
      <div style={{ marginBottom: 28 }}>
        <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 20, fontWeight: 700 }}>Choose your theme</h2>
        <p style={{ fontSize: 13, color: 'var(--text-secondary)', marginTop: 2 }}>Pick how the world sees your portfolio</p>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 12, marginBottom: 28 }}>
        {TEMPLATES.map(t => {
          const isSelected = selected === t.id;
          return (
            <button
              key={t.id}
              type="button"
              onClick={() => setSelected(t.id)}
              style={{
                display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                padding: '16px 20px', borderRadius: 'var(--radius-lg)', cursor: 'pointer',
                background: isSelected ? 'var(--bg-elevated)' : 'var(--bg-card)',
                border: isSelected ? '1px solid var(--accent-border)' : '1px solid var(--border)',
                textAlign: 'left', transition: 'all 0.2s', width: '100%',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
                {/* Color swatch */}
                <div style={{ display: 'flex', gap: 4 }}>
                  {t.colors.map((c, i) => (
                    <div key={i} style={{ width: 20, height: 20, borderRadius: 4, background: c, border: '1px solid rgba(255,255,255,0.1)' }} />
                  ))}
                </div>
                <div>
                  <div style={{ fontWeight: 600, fontSize: 15, fontFamily: 'var(--font-display)', color: isSelected ? t.accent : 'var(--text-primary)', marginBottom: 2 }}>{t.name}</div>
                  <div style={{ fontSize: 13, color: 'var(--text-secondary)' }}>{t.desc}</div>
                </div>
              </div>
              {isSelected && (
                <div style={{ width: 22, height: 22, borderRadius: '50%', background: 'var(--accent)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                  <Check size={13} color="#000" strokeWidth={3} />
                </div>
              )}
            </button>
          );
        })}
      </div>

      <button onClick={saveTemplate} disabled={saving || selected === user?.templateId} className="btn btn-primary" style={{ width: '100%', justifyContent: 'center', padding: 12 }}>
        {saving ? 'Applying...' : selected === user?.templateId ? 'Current theme' : `Apply ${TEMPLATES.find(t => t.id === selected)?.name} theme`}
      </button>
    </div>
  );
}
