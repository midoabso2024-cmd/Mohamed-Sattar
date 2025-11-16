
import React from 'react';
import type { Section } from '../types';
import { useLanguage } from '../contexts/LanguageContext';

const SocialLink: React.FC<{ href: string, children: React.ReactNode }> = ({ href, children }) => (
    <a href={href} target="_blank" rel="noopener noreferrer" className="font-semibold text-text-light hover:text-teal transition-colors duration-300">
        {children}
    </a>
);

const FooterLink: React.FC<{ onClick: () => void, children: React.ReactNode }> = ({ onClick, children }) => (
    <button onClick={onClick} className="font-semibold text-text-light hover:text-teal transition-colors duration-300 text-center md:text-start">
        {children}
    </button>
);

interface FooterProps {
  navigateTo: (section: Section) => void;
}

const Footer: React.FC<FooterProps> = ({ navigateTo }) => {
  const { t } = useLanguage();
  return (
    <footer className="bg-transparent text-text-light mt-12 border-t-2 border-border-light">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center md:text-start">
          
          {/* Column 1: About & Social */}
          <div className="space-y-4">
            <h3 className="text-xl font-bold uppercase tracking-wider text-text-dark">Offline-Me</h3>
            <p className="text-sm">{t('footerMission')}</p>
            <div className="flex items-center justify-center md:justify-start gap-4 md:gap-6 flex-wrap mt-4">
                <SocialLink href="https://www.facebook.com/offlinemeegypt">{t('socialFacebook')}</SocialLink>
                <SocialLink href="https://www.instagram.com/offlinemeegypt/">{t('socialInstagram')}</SocialLink>
                <SocialLink href="https://www.tiktok.com/@offlinemeegypt">{t('socialTiktok')}</SocialLink>
                 <SocialLink href="https://www.youtube.com/@offlinemeegypt">{t('socialYoutube')}</SocialLink>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div className="space-y-4">
            <h3 className="text-xl font-bold uppercase tracking-wider text-text-dark">{t('quickLinks')}</h3>
            <nav className="flex flex-col space-y-2">
              <FooterLink onClick={() => navigateTo('story')}>{t('navStory')}</FooterLink>
              <FooterLink onClick={() => navigateTo('interactive')}>{t('navInteractive')}</FooterLink>
              <FooterLink onClick={() => navigateTo('insights')}>{t('navInsights')}</FooterLink>
              <FooterLink onClick={() => navigateTo('explore')}>{t('navLibrary')}</FooterLink>
            </nav>
          </div>

          {/* Column 3: Important Info */}
          <div className="space-y-4 text-sm">
            <h3 className="text-xl font-bold uppercase tracking-wider text-text-dark">{t('importantInfo')}</h3>
            <div>
              <p><span className="font-bold text-text-dark">{t('storyAndArt')}</span> {t('authors')}</p>
              <p><span className="font-bold text-text-dark">{t('supervisedBy')}</span> {t('supervisors')}</p>
            </div>
             <div>
                <a href="mailto:sattar82x@gmail.com" className="font-bold bg-gradient-to-r from-teal to-violet text-transparent bg-clip-text">{t('contactUs')}</a>
            </div>
            <div className="pt-2">
              <h4 className="font-bold text-text-dark">{t('disclaimer')}</h4>
              <p>{t('disclaimerText')}</p>
            </div>
          </div>

        </div>
        <div className="text-center mt-12 pt-8 border-t border-border-light/50">
            <p className="text-xs">{t('copyrightText', { year: new Date().getFullYear() })}</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;