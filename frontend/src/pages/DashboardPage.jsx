import { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { useAuth } from '../context/AuthContext';
import ProfileForm from '../components/dashboard/ProfileForm';
import ProjectsForm from '../components/dashboard/ProjectsForm';
import SkillsForm from '../components/dashboard/SkillsForm';
import TemplateSelector from '../components/dashboard/TemplateSelector';
import LivePreview from '../components/dashboard/LivePreview';
import { ExternalLink, LogOut, Eye, EyeOff } from 'lucide-react';

const TABS = ['Profile', 'Projects', 'Skills', 'Theme'];

export default function DashboardPage() {
  const { user, logout } = useAuth();
  const [activeTab, setActiveTab] = useState('Profile');
  const [showPreview, setShowPreview] = useState(true);

  const portfolioUrl = `/${user?.username}`;

  return (
    <>
      <Helmet><title>Dashboard — CodeFolio</title></Helmet>
      <div style={{ minHeight: '100vh', background: 'var(--bg-primary)', display: 'flex', flexDirection: 'column' }}>

        {/* Top bar */}
        <header style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '16px 24px', borderBottom: '1px solid var(--border)', background: 'var(--bg-secondary)', position: 'sticky', top: 0, zIndex: 100 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
            <span style={{ fontFamily: 'var(--font-display)', fontSize: 18, fontWeight: 700, color: 'var(--accent)' }}>CodeFolio</span>
            <span style={{ color: 'var(--border)', fontSize: 18 }}>|</span>
            <span style={{ fontSize: 13, color: 'var(--text-secondary)', fontFamily: 'var(--font-mono)' }}>@{user?.username}</span>
          </div>
          <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
            <button onClick={() => setShowPreview(!showPreview)} className="btn btn-ghost" style={{ padding: '7px 14px', fontSize: 13, gap: 6 }}>
              {showPreview ? <EyeOff size={14} /> : <Eye size={14} />}
              {showPreview ? 'Hide preview' : 'Show preview'}
            </button>
            <a href={portfolioUrl} target="_blank" rel="noreferrer" className="btn btn-ghost" style={{ padding: '7px 14px', fontSize: 13, gap: 6 }}>
              <ExternalLink size={14} /> View live
            </a>
            <button onClick={logout} className="btn btn-ghost" style={{ padding: '7px 14px', fontSize: 13, gap: 6, color: 'var(--text-secondary)' }}>
              <LogOut size={14} /> Logout
            </button>
          </div>
        </header>

        <div style={{ display: 'flex', flex: 1, overflow: 'hidden' }}>
          {/* Editor panel */}
          <div style={{ width: showPreview ? '50%' : '100%', transition: 'width 0.3s ease', display: 'flex', flexDirection: 'column', borderRight: showPreview ? '1px solid var(--border)' : 'none', overflow: 'auto' }}>

            {/* Tabs */}
            <div style={{ display: 'flex', borderBottom: '1px solid var(--border)', padding: '0 24px', background: 'var(--bg-secondary)', position: 'sticky', top: 0, zIndex: 10 }}>
              {TABS.map(tab => (
                <button key={tab} onClick={() => setActiveTab(tab)} style={{
                  padding: '14px 16px',
                  fontSize: 13,
                  fontWeight: 500,
                  background: 'none',
                  border: 'none',
                  borderBottom: activeTab === tab ? '2px solid var(--accent)' : '2px solid transparent',
                  color: activeTab === tab ? 'var(--accent)' : 'var(--text-secondary)',
                  cursor: 'pointer',
                  transition: 'all 0.2s',
                  fontFamily: 'var(--font-body)',
                }}>
                  {tab}
                </button>
              ))}
            </div>

            {/* Tab content */}
            <div style={{ padding: 24, flex: 1 }} className="page-enter">
              {activeTab === 'Profile' && <ProfileForm />}
              {activeTab === 'Projects' && <ProjectsForm />}
              {activeTab === 'Skills' && <SkillsForm />}
              {activeTab === 'Theme' && <TemplateSelector />}
            </div>
          </div>

          {/* Live preview panel */}
          {showPreview && (
            <div style={{ width: '50%', overflow: 'auto', background: 'var(--bg-elevated)' }}>
              <div style={{ padding: '12px 16px', borderBottom: '1px solid var(--border)', fontSize: 12, color: 'var(--text-muted)', fontFamily: 'var(--font-mono)', display: 'flex', alignItems: 'center', gap: 8 }}>
                <span style={{ width: 8, height: 8, borderRadius: '50%', background: 'var(--accent)', display: 'inline-block', animation: 'pulse 2s infinite' }}></span>
                live preview
              </div>
              <style>{`@keyframes pulse { 0%,100%{opacity:1} 50%{opacity:0.4} }`}</style>
              <LivePreview />
            </div>
          )}
        </div>
      </div>
    </>
  );
}
