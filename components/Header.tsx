

import React from 'react';
import type { Section } from '../types';
import { useLanguage } from '../contexts/LanguageContext';
import Icon from './Icon';

interface HeaderProps {
  navigateTo: (section: Section) => void;
  currentSection: Section;
}

const NavLink: React.FC<{
  section: Section;
  currentSection: Section;
  navigateTo: (section: Section) => void;
  // FIX: Corrected typo from React.React.Node to React.ReactNode
  children: React.ReactNode;
}> = ({ section, currentSection, navigateTo, children }) => {
  const isActive = currentSection === section;
  return (
    <button
      onClick={() => navigateTo(section)}
      className={`relative px-3 py-2 text-sm md:text-base font-bold transition-colors duration-200 flex items-center gap-2 group ${
        isActive
          ? 'text-transparent bg-clip-text bg-gradient-to-r from-teal to-violet'
          : 'text-text-light hover:text-text-dark'
      }`}
    >
      {children}
      <span className={`absolute bottom-0 left-1/2 -translate-x-1/2 h-0.5 bg-gradient-to-r from-teal to-violet transition-all duration-300 ${isActive ? 'w-3/5' : 'w-0 group-hover:w-3/5'}`} />
    </button>
  );
};

const Header: React.FC<HeaderProps> = ({ navigateTo, currentSection }) => {
  const { t } = useLanguage();

  return (
    <header className="bg-cream/80 backdrop-blur-lg shadow-2xl shadow-black/20 sticky top-0 z-50 border-b border-border-light">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <div className="flex items-center cursor-pointer" onClick={() => navigateTo('home')}>
            <h1 className="text-2xl font-bold bg-gradient-to-r from-teal to-violet text-transparent bg-clip-text tracking-wider uppercase">Offline-Me</h1>
          </div>
          <nav className="flex items-center space-x-1 md:space-x-2">
            <NavLink section="story" currentSection={currentSection} navigateTo={navigateTo}>{t('navStory')}</NavLink>
            <NavLink section="interactive" currentSection={currentSection} navigateTo={navigateTo}>{t('navInteractive')}</NavLink>
            <NavLink section="insights" currentSection={currentSection} navigateTo={navigateTo}>{t('navInsights')}</NavLink>
            <NavLink section="explore" currentSection={currentSection} navigateTo={navigateTo}>{t('navLibrary')}</NavLink>
            <NavLink section="about" currentSection={currentSection} navigateTo={navigateTo}>{t('navAbout')}</NavLink>
          </nav>
        </div>
      </div>
    </header>
  );
};

export default Header;