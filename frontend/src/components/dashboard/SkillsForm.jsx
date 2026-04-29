import { useState } from 'react';
import toast from 'react-hot-toast';
import { useAuth } from '../../context/AuthContext';
import api from '../../utils/api';
import { Plus, X } from 'lucide-react';

const CATEGORIES = ['Frontend', 'Backend', 'DevOps', 'Mobile', 'Database', 'Other'];
const LEVELS = ['Beginner', 'Intermediate', 'Advanced', 'Expert'];

const LEVEL_COLORS = {
  Beginner: 'var(--text-muted)',
  Intermediate: 'var(--blue)',
  Advanced: 'var(--accent)',
  Expert: 'var(--amber)',
};

export default function SkillsForm() {
  const { user, updateUser } = useAuth();
  const [skills, setSkills] = useState(user?.skills || []);
  const [newSkill, setNewSkill] = useState('');
  const [newCategory, setNewCategory] = useState('Frontend');
  const [newLevel, setNewLevel] = useState('Intermediate');
  const [saving, setSaving] = useState(false);

  const addSkill = () => {
    const name = newSkill.trim();
    if (!name) return;
    if (skills.some(s => s.name.toLowerCase() === name.toLowerCase())) {
      toast.error('Skill already added');
      return;
    }
    setSkills(prev => [...prev, { name, category: newCategory, level: newLevel }]);
    setNewSkill('');
  };

  const removeSkill = (index) => setSkills(prev => prev.filter((_, i) => i !== index));

  const saveSkills = async () => {
    setSaving(true);
    try {
      const res = await api.put('/user/skills', { skills });
      updateUser({ ...user, skills: res.data.skills });
      toast.success('Skills saved!');
    } catch {
      toast.error('Failed to save skills');
    } finally {
      setSaving(false);
    }
  };

  const byCategory = CATEGORIES.reduce((acc, cat) => {
    acc[cat] = skills.filter(s => s.category === cat);
    return acc;
  }, {});

  return (
    <div>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 24 }}>
        <div>
          <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 20, fontWeight: 700 }}>Skills</h2>
          <p style={{ fontSize: 13, color: 'var(--text-secondary)', marginTop: 2 }}>{skills.length} skills added</p>
        </div>
        <button onClick={saveSkills} disabled={saving} className="btn btn-primary">
          {saving ? 'Saving...' : 'Save skills'}
        </button>
      </div>

      {/* Add skill */}
      <div className="card" style={{ marginBottom: 24, background: 'var(--bg-elevated)' }}>
        <h3 style={{ fontSize: 14, fontWeight: 600, marginBottom: 16, color: 'var(--text-secondary)' }}>Add skill</h3>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr auto auto auto', gap: 10, alignItems: 'flex-end' }}>
          <div className="form-group" style={{ margin: 0 }}>
            <input
              placeholder="e.g. React, Python, Docker..."
              value={newSkill}
              onChange={e => setNewSkill(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && (e.preventDefault(), addSkill())}
            />
          </div>
          <select value={newCategory} onChange={e => setNewCategory(e.target.value)} style={{ width: 'auto' }}>
            {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
          </select>
          <select value={newLevel} onChange={e => setNewLevel(e.target.value)} style={{ width: 'auto' }}>
            {LEVELS.map(l => <option key={l} value={l}>{l}</option>)}
          </select>
          <button onClick={addSkill} className="btn btn-primary" style={{ padding: '10px 14px', whiteSpace: 'nowrap' }}>
            <Plus size={16} />
          </button>
        </div>
      </div>

      {/* Skills by category */}
      {CATEGORIES.map(cat => {
        const catSkills = byCategory[cat];
        if (catSkills.length === 0) return null;
        return (
          <div key={cat} style={{ marginBottom: 24 }}>
            <h3 style={{ fontSize: 12, fontWeight: 600, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: 12, fontFamily: 'var(--font-mono)' }}>{cat}</h3>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
              {catSkills.map((skill, idx) => {
                const globalIdx = skills.findIndex(s => s.name === skill.name && s.category === skill.category);
                return (
                  <div key={`${skill.name}-${idx}`} style={{
                    display: 'inline-flex', alignItems: 'center', gap: 8,
                    background: 'var(--bg-elevated)', border: '1px solid var(--border)',
                    borderRadius: 20, padding: '6px 12px', fontSize: 13,
                  }}>
                    <span>{skill.name}</span>
                    <span style={{ fontSize: 11, color: LEVEL_COLORS[skill.level], fontFamily: 'var(--font-mono)' }}>{skill.level}</span>
                    <button
                      onClick={() => removeSkill(globalIdx)}
                      style={{ background: 'none', border: 'none', color: 'var(--text-muted)', padding: 0, display: 'flex', cursor: 'pointer' }}
                    >
                      <X size={12} />
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
        );
      })}

      {skills.length === 0 && (
        <div style={{ textAlign: 'center', padding: '48px 24px', border: '1px dashed var(--border)', borderRadius: 'var(--radius-lg)', color: 'var(--text-muted)', fontFamily: 'var(--font-mono)', fontSize: 13 }}>
          No skills yet. Start typing above.
        </div>
      )}
    </div>
  );
}
