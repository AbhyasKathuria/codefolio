import { useAuth } from '../../context/AuthContext';
import MinimalistTemplate from '../templates/MinimalistTemplate';
import CyberpunkTemplate from '../templates/CyberpunkTemplate';
import CorporateTemplate from '../templates/CorporateTemplate';

const templateMap = {
  minimalist: MinimalistTemplate,
  cyberpunk: CyberpunkTemplate,
  corporate: CorporateTemplate,
};

export default function LivePreview() {
  const { user } = useAuth();
  if (!user) return null;

  const PortfolioLayout = templateMap[user.templateId] || MinimalistTemplate;

  const portfolioData = {
    username: user.username,
    profile: user.profile,
    projects: user.projects || [],
    skills: user.skills || [],
    templateId: user.templateId,
    isPro: user.isPro,
  };

  return (
    <div style={{ transform: 'scale(0.7)', transformOrigin: 'top center', width: '142%', pointerEvents: 'none', userSelect: 'none' }}>
      <PortfolioLayout data={portfolioData} isPreview={true} />
    </div>
  );
}
