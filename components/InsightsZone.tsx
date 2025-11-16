

import React from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import Icon, { IconName } from './Icon';

const InfoCard: React.FC<{ title: string; children: React.ReactNode; icon: React.ReactNode; conclusion: string; }> = ({ title, children, icon, conclusion }) => (
  <div className="bg-surface/50 backdrop-blur-lg border border-border-light rounded-lg shadow-lg p-6 flex flex-col hover:border-teal/50 transition-all duration-300 transform hover:-translate-y-1 h-full">
    <div className="flex items-center mb-4">
      <div 
        style={{backgroundImage: 'radial-gradient(circle, rgba(59, 130, 246, 0.1) 0%, rgba(59, 130, 246, 0) 100%)'}}
        className="rounded-full p-3 me-4 flex-shrink-0"
      >
        {icon}
      </div>
      <h3 className="text-xl font-bold text-text-dark text-start">{title}</h3>
    </div>
    <div className="text-text-light text-start flex-grow">{children}</div>
    <p className="text-magenta font-bold text-center mt-4 pt-4 border-t border-border-light/50">"{conclusion}"</p>
  </div>
);

const InsightsZone: React.FC = () => {
  const { t } = useLanguage();

  const infographics = [
    { id: 1, iconName: 'insight-emotional', contentKey: 'infographic_emotional' },
    { id: 2, iconName: 'insight-nomophobia', contentKey: 'infographic_nomophobia' },
    { id: 3, iconName: 'insight-global', contentKey: 'infographic_global' },
    { id: 4, iconName: 'insight-recovery', contentKey: 'infographic_recovery' },
    { id: 5, iconName: 'insight-tips', contentKey: 'infographic_tips' },
    { id: 6, iconName: 'insight-physical', contentKey: 'infographic_physical' }
  ];

  return (
    <div className="space-y-12">
      <div className="text-center">
        <h2 className="text-4xl font-bold text-text-dark uppercase tracking-wider">{t('insightsZoneTitle')}</h2>
        <p className="mt-2 text-lg text-text-light">{t('insightsZoneSubtitle')}</p>
      </div>
      <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
        {infographics.map(info => {
          const content = t(info.contentKey);
          if (!content || !content.points) {
            return null;
          }
          return (
            <InfoCard 
              key={info.id}
              title={content.title}
              icon={<Icon name={info.iconName as IconName} className="h-6 w-6" />}
              conclusion={content.conclusion}
            >
              <ul className="space-y-3 mt-4">
                {content.points.map((point: string, index: number) => 
                  <li key={index} className="flex items-start">
                    <Icon name="bullet-circle" className="w-5 h-5 me-3 mt-1 flex-shrink-0" />
                    <span dangerouslySetInnerHTML={{ __html: point }} />
                  </li>
                )}
              </ul>
            </InfoCard>
          );
        })}
      </div>
    </div>
  );
};

export default InsightsZone;