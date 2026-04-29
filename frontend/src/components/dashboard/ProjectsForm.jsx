import { useState } from 'react';
import { useForm } from 'react-hook-form';
import toast from 'react-hot-toast';
import { useAuth } from '../../context/AuthContext';
import api from '../../utils/api';
import { Plus, Trash2, Edit3, X, Star } from 'lucide-react';

const EMPTY_FORM = { title: '', description: '', techStack: '', repoLink: '', liveLink: '', screenshot: '', featured: false };

export default function ProjectsForm() {
  const { user, updateUser } = useAuth();
  const [editingId, setEditingId] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const { register, handleSubmit, reset, formState: { errors, isSubmitting } } = useForm({ defaultValues: EMPTY_FORM });

  const projects = user?.projects || [];

  const openAdd = () => { reset(EMPTY_FORM); setEditingId(null); setShowForm(true); };
  const openEdit = (p) => {
    reset({ ...p, techStack: p.techStack?.join(', ') || '' });
    setEditingId(p._id);
    setShowForm(true);
  };
  const closeForm = () => { setShowForm(false); setEditingId(null); reset(EMPTY_FORM); };

  const onSubmit = async (data) => {
    const payload = { ...data, techStack: data.techStack.split(',').map(t => t.trim()).filter(Boolean) };
    try {
      let res;
      if (editingId) {
        res = await api.put(`/user/projects/${editingId}`, payload);
      } else {
        res = await api.post('/user/projects', payload);
      }
      updateUser({ ...user, projects: res.data.projects });
      toast.success(editingId ? 'Project updated!' : 'Project added!');
      closeForm();
    } catch (err) {
      toast.error(err.response?.data?.error || 'Failed to save project');
    }
  };

  const deleteProject = async (id) => {
    if (!confirm('Delete this project?')) return;
    try {
      const res = await api.delete(`/user/projects/${id}`);
      updateUser({ ...user, projects: res.data.projects });
      toast.success('Project deleted');
    } catch {
      toast.error('Failed to delete project');
    }
  };

  return (
    <div>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 24 }}>
        <div>
          <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 20, fontWeight: 700 }}>Projects</h2>
          <p style={{ fontSize: 13, color: 'var(--text-secondary)', marginTop: 2 }}>{projects.length} project{projects.length !== 1 ? 's' : ''} added</p>
        </div>
        <button type="button" onClick={openAdd} className="btn btn-primary" style={{ gap: 6 }}>
          <Plus size={16} /> Add project
        </button>
      </div>

      {/* Add/Edit form */}
      {showForm && (
        <div className="card" style={{ marginBottom: 24, border: '1px solid var(--accent-border)', background: 'var(--bg-elevated)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
            <h3 style={{ fontFamily: 'var(--font-display)', fontSize: 16, fontWeight: 600 }}>
              {editingId ? 'Edit project' : 'New project'}
            </h3>
            <button type="button" onClick={closeForm} style={{ background: 'none', border: 'none', color: 'var(--text-secondary)', padding: 4 }}><X size={16} /></button>
          </div>
          <form onSubmit={handleSubmit(onSubmit)} style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            <div className="form-group">
              <label className="form-label">Title *</label>
              <input placeholder="God's Eye — OSINT Platform" {...register('title', { required: 'Title is required' })} />
              {errors.title && <span className="form-error">{errors.title.message}</span>}
            </div>
            <div className="form-group">
              <label className="form-label">Description *</label>
              <textarea rows={3} placeholder="What does it do? What problem does it solve?" style={{ resize: 'vertical' }} {...register('description', { required: 'Description is required' })} />
              {errors.description && <span className="form-error">{errors.description.message}</span>}
            </div>
            <div className="form-group">
              <label className="form-label">Tech stack <span style={{ color: 'var(--text-muted)', fontWeight: 400 }}>(comma separated)</span></label>
              <input placeholder="React, FastAPI, MongoDB, Docker" {...register('techStack')} />
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
              <div className="form-group">
                <label className="form-label">Repo link</label>
                <input placeholder="https://github.com/..." {...register('repoLink')} />
              </div>
              <div className="form-group">
                <label className="form-label">Live link</label>
                <input placeholder="https://yourproject.com" {...register('liveLink')} />
              </div>
            </div>
            <div className="form-group">
              <label className="form-label">Screenshot URL</label>
              <input placeholder="https://..." {...register('screenshot')} />
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <input type="checkbox" id="featured" {...register('featured')} style={{ width: 'auto', accentColor: 'var(--accent)' }} />
              <label htmlFor="featured" style={{ fontSize: 14, cursor: 'pointer' }}>Mark as featured project</label>
            </div>
            <div style={{ display: 'flex', gap: 10, justifyContent: 'flex-end' }}>
              <button type="button" onClick={closeForm} className="btn btn-ghost">Cancel</button>
              <button type="submit" className="btn btn-primary" disabled={isSubmitting}>
                {isSubmitting ? 'Saving...' : editingId ? 'Update project' : 'Add project'}
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Projects list */}
      {projects.length === 0 && !showForm && (
        <div style={{ textAlign: 'center', padding: '48px 24px', border: '1px dashed var(--border)', borderRadius: 'var(--radius-lg)', color: 'var(--text-muted)' }}>
          <p style={{ fontFamily: 'var(--font-mono)', fontSize: 13, marginBottom: 12 }}>No projects yet</p>
          <button onClick={openAdd} className="btn btn-ghost" style={{ fontSize: 13 }}>Add your first project</button>
        </div>
      )}

      <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
        {projects.map(p => (
          <div key={p._id} className="card" style={{ padding: 16 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 4 }}>
                  <span style={{ fontWeight: 600, fontSize: 15, fontFamily: 'var(--font-display)' }}>{p.title}</span>
                  {p.featured && <Star size={13} style={{ color: 'var(--amber)', fill: 'var(--amber)' }} />}
                </div>
                <p style={{ fontSize: 13, color: 'var(--text-secondary)', marginBottom: 8, lineHeight: 1.5 }}>{p.description?.slice(0, 100)}{p.description?.length > 100 ? '...' : ''}</p>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                  {p.techStack?.map(t => <span key={t} className="badge badge-muted">{t}</span>)}
                </div>
              </div>
              <div style={{ display: 'flex', gap: 6, marginLeft: 12, flexShrink: 0 }}>
                <button onClick={() => openEdit(p)} className="btn btn-ghost" style={{ padding: '6px 10px' }}><Edit3 size={14} /></button>
                <button onClick={() => deleteProject(p._id)} className="btn btn-danger" style={{ padding: '6px 10px' }}><Trash2 size={14} /></button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
