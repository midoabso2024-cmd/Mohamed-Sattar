

import React from 'react';
import type { Section } from '../types';
import { useLanguage } from '../contexts/LanguageContext';
import Icon from './Icon';

interface LandingNavGridProps {
    navigateTo: (section: Section) => void;
}

const NavCard: React.FC<{title: string, description: string, onClick: () => void}> = ({ title, description, onClick }) => (
    <button 
        onClick={onClick}
        className="bg-surface/50 backdrop-blur-md border border-border-light p-6 rounded-lg text-start group hover:bg-white/10 transition-all duration-300 transform hover:-translate-y-1 shadow-lg"
    >
        <h3 className="text-xl font-bold text-teal group-hover:underline">{title}</h3>
        <p className="text-text-light mt-1">{description}</p>
    </button>
);

const LandingNavGrid: React.FC<LandingNavGridProps> = ({ navigateTo }) => {
    const { t } = useLanguage();

    return (
        <div className="py-16 mt-12">
            <div className="text-center mb-12">
                <div className="flex justify-center mb-4">
                    <Icon name="grid" className="h-20 w-20" />
                </div>
                <h2 className="text-3xl md:text-4xl font-bold text-text-dark uppercase tracking-wider">{t('exploreTitle')}</h2>
            </div>
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4 max-w-7xl mx-auto">
                <NavCard 
                    title={t('navCardInsightsTitle')} 
                    description={t('navCardInsightsDesc')}
                    onClick={() => navigateTo('insights')}
                />
                 <NavCard 
                    title={t('navCardCharactersTitle')} 
                    description={t('navCardCharactersDesc')}
                    onClick={() => navigateTo('story')}
                />
                 <NavCard 
                    title={t('navCardLibraryTitle')} 
                    description={t('navCardLibraryDesc')}
                    onClick={() => navigateTo('explore')}
                />
                <NavCard 
                    title={t('navCardInteractiveTitle')} 
                    description={t('navCardInteractiveDesc')}
                    onClick={() => navigateTo('interactive')}
                />
            </div>
        </div>
    );
};

export default LandingNavGrid;