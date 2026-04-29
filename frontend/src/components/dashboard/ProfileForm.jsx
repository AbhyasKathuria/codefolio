import { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import toast from 'react-hot-toast';
import { useAuth } from '../../context/AuthContext';
import api from '../../utils/api';

export default function ProfileForm() {
  const { user, updateUser } = useAuth();
  const { register, handleSubmit, reset, formState: { errors, isSubmitting, isDirty } } = useForm();

  useEffect(() => {
    if (user) {
      reset({
        name: user.profile?.name || '',
        bio: user.profile?.bio || '',
        tagline: user.profile?.tagline || '',
        location: user.profile?.location || '',
        avatar: user.profile?.avatar || '',
        resumeUrl: user.profile?.resumeUrl || '',
        github: user.profile?.socialLinks?.github || '',
        linkedin: user.profile?.socialLinks?.linkedin || '',
        twitter: user.profile?.socialLinks?.twitter || '',
        website: user.profile?.socialLinks?.website || '',
        openToWork: user.profile?.openToWork || false,
        contactEmail: user.contactEmail || '',
      });
    }
  }, [user, reset]);

  const onSubmit = async (data) => {
    try {
      const res = await api.put('/user/profile', {
        name: data.name,
        bio: data.bio,
        tagline: data.tagline,
        location: data.location,
        avatar: data.avatar,
        resumeUrl: data.resumeUrl,
        openToWork: data.openToWork,
        contactEmail: data.contactEmail,
        socialLinks: {
          github: data.github,
          linkedin: data.linkedin,
          twitter: data.twitter,
          website: data.website,
        },
      });
      updateUser(res.data.user);
      toast.success('Profile saved!');
    } catch (err) {
      toast.error(err.response?.data?.error || 'Failed to save profile');
    }
  };

  const Section = ({ title, children }) => (
    <div style={{ marginBottom: 32 }}>
      <h3 style={{ fontFamily: 'var(--font-display)', fontSize: 14, fontWeight: 600, color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: 16, paddingBottom: 8, borderBottom: '1px solid var(--border)' }}>{title}</h3>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>{children}</div>
    </div>
  );

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 28 }}>
        <div>
          <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 20, fontWeight: 700 }}>Profile</h2>
          <p style={{ fontSize: 13, color: 'var(--text-secondary)', marginTop: 2 }}>Your public identity</p>
        </div>
        <button type="submit" className="btn btn-primary" disabled={isSubmitting || !isDirty}>
          {isSubmitting ? 'Saving...' : 'Save changes'}
        </button>
      </div>

      <Section title="Basic Info">
        <div className="form-group">
          <label className="form-label">Full Name</label>
          <input placeholder="Abhyas Kathuria" {...register('name', { required: 'Name is required' })} />
          {errors.name && <span className="form-error">{errors.name.message}</span>}
        </div>
        <div className="form-group">
          <label className="form-label">Tagline <span style={{ color: 'var(--text-muted)', fontWeight: 400 }}>(short headline)</span></label>
          <input placeholder="Full Stack Developer · BCA Student · Open Source Enthusiast" {...register('tagline')} />
        </div>
        <div className="form-group">
          <label className="form-label">Bio</label>
          <textarea rows={4} placeholder="Tell the world who you are and what you build..." {...register('bio', { maxLength: { value: 500, message: 'Max 500 characters' } })} style={{ resize: 'vertical' }} />
          {errors.bio && <span className="form-error">{errors.bio.message}</span>}
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
          <div className="form-group">
            <label className="form-label">Location</label>
            <input placeholder="Bangalore, India" {...register('location')} />
          </div>
          <div className="form-group">
            <label className="form-label">Avatar URL</label>
            <input placeholder="https://github.com/you.png" {...register('avatar')} />
          </div>
        </div>
        <div className="form-group">
          <label className="form-label">Resume URL</label>
          <input placeholder="https://drive.google.com/..." {...register('resumeUrl')} />
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <input type="checkbox" id="openToWork" {...register('openToWork')} style={{ width: 'auto', accentColor: 'var(--accent)' }} />
          <label htmlFor="openToWork" style={{ fontSize: 14, color: 'var(--text-primary)', cursor: 'pointer' }}>Show "Open to Work" badge</label>
        </div>
      </Section>

      <Section title="Social Links">
        {[
          { name: 'github', label: 'GitHub', placeholder: 'https://github.com/AbhyasKathuria' },
          { name: 'linkedin', label: 'LinkedIn', placeholder: 'https://linkedin.com/in/...' },
          { name: 'twitter', label: 'Twitter / X', placeholder: 'https://twitter.com/...' },
          { name: 'website', label: 'Website', placeholder: 'https://yoursite.com' },
        ].map(s => (
          <div key={s.name} className="form-group">
            <label className="form-label">{s.label}</label>
            <input placeholder={s.placeholder} {...register(s.name)} />
          </div>
        ))}
      </Section>

      <Section title="Contact">
        <div className="form-group">
          <label className="form-label">Contact email <span style={{ color: 'var(--text-muted)', fontWeight: 400 }}>(where messages are forwarded — never shown publicly)</span></label>
          <input type="email" placeholder="your@email.com" {...register('contactEmail')} />
        </div>
      </Section>

      <button type="submit" className="btn btn-primary" disabled={isSubmitting || !isDirty} style={{ width: '100%', justifyContent: 'center', padding: 12 }}>
        {isSubmitting ? 'Saving...' : 'Save profile'}
      </button>
    </form>
  );
}
