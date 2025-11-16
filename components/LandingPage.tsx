

import React, { useRef, useEffect } from 'react';
import type { Section } from '../types';
import { useLanguage } from '../contexts/LanguageContext';
import LandingNavGrid from './LandingLibrary';
import Chatbot from './Chatbot';
import ImageStudio from './ImageStudio';
import Icon, { IconName } from './Icon';
import InteractiveZone from './InteractiveZone';
import useOnScreen from '../hooks/useOnScreen';
import Testimonials from './Testimonials';

interface LandingPageProps {
  navigateTo: (section: Section) => void;
  scrollToSection?: 'quiz' | 'chatbot' | 'studio' | 'explore';
}

interface AnimatedSectionProps {
  children: React.ReactNode;
  className?: string;
  sectionRef?: React.RefObject<HTMLDivElement>;
}

const AnimatedSection: React.FC<AnimatedSectionProps> = ({ children, className = '', sectionRef }) => {
  const internalRef = useRef<HTMLDivElement>(null);
  const ref = sectionRef || internalRef;
  const isVisible = useOnScreen(ref);

  return (
    <div
      ref={ref}
      className={`${className} transition-all duration-1000 ease-out ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
    >
      {children}
    </div>
  );
};


const FeatureCard: React.FC<{
    iconName: IconName;
    title: string;
    subtitle: string;
    onClick: () => void;
}> = ({ iconName, title, subtitle, onClick }) => (
     <button
        onClick={onClick}
        className="w-full h-full bg-slate-800/40 backdrop-blur-md border border-slate-500/30 p-6 rounded-2xl text-center group transition-all duration-300 transform hover:-translate-y-1 hover:border-slate-500/50 hover:bg-slate-800/60 shadow-lg shadow-black/30 flex flex-col items-center"
    >
        <Icon name={iconName} className="h-10 w-10 mb-4" />
        <h3 className="text-xl font-bold text-text-dark">{title}</h3>
        <p className="text-sm text-text-light mt-1">{subtitle}</p>
    </button>
);

const SectionSeparator: React.FC = () => (
    <div className="max-w-2xl mx-auto">
        <hr className="border-t-2 border-border-light" />
    </div>
);


const LandingPage: React.FC<LandingPageProps> = ({ navigateTo, scrollToSection }) => {
  const { t } = useLanguage();
  const quizRef = useRef<HTMLDivElement>(null);
  const chatbotRef = useRef<HTMLDivElement>(null);
  const studioRef = useRef<HTMLDivElement>(null);
  const exploreRef = useRef<HTMLDivElement>(null);

  const scrollToRef = (ref: React.RefObject<HTMLDivElement>) => {
    ref.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  useEffect(() => {
    // A small timeout to ensure the component has rendered before scrolling
    setTimeout(() => {
      if (scrollToSection === 'quiz') scrollToRef(quizRef);
      if (scrollToSection === 'chatbot') scrollToRef(chatbotRef);
      if (scrollToSection === 'studio') scrollToRef(studioRef);
      if (scrollToSection === 'explore') scrollToRef(exploreRef);
    }, 100);
  }, [scrollToSection]);


  const quizSubtitle = t('quizSectionTitle').includes(':') 
    ? t('quizSectionTitle').split(': ')[1] 
    : t('quizSectionSubtitle');

  return (
    <>
      <div className="min-h-screen flex flex-col justify-center items-center text-center -mt-20 px-4">
        
        {/* Hero Section */}
        <div className="flex-grow flex flex-col justify-center items-center">
          <img
            src="https://scontent.fcai19-7.fna.fbcdn.net/v/t39.30808-6/580816319_122097897453122002_216680003416279190_n.jpg?_nc_cat=102&ccb=1-7&_nc_sid=6ee11a&_nc_ohc=ZqTJMJE0VBQQ7kNvwHi5vBG&_nc_oc=AdmL3gbqH_s35E6I50Azy5jKREPL8Gw3kXPtKDNTmGxxfj1TgrP0sSVvI2ZH68Y8HCI&_nc_zt=23&_nc_ht=scontent.fcai19-7.fna&_nc_gid=MI1YUjrdD7i8PWDwpCaXiQ&oh=00_AfjGCVSeYpzOw_0oLPn8-dEp8DZLc8XlUmz6rLvN2ZKRYQ&oe=692000D9"
            alt="Offline-Me Logo"
            className="h-32 w-32 md:h-40 md:w-40 mb-6 rounded-full shadow-[0_0_25px_rgba(59,130,246,0.4)] border-2 border-teal/50"
          />
          <h2 className="text-5xl md:text-6xl font-bold tracking-wider bg-gradient-to-r from-teal to-violet text-transparent bg-clip-text">Offline-Me</h2>
          <h1 className="text-4xl md:text-6xl font-extrabold text-text-dark my-3 leading-tight">{t('tagline')}</h1>
          <p className="max-w-2xl text-md md:text-lg text-text-light">{t('subTagline')}</p>
          <button
            onClick={() => navigateTo('story')}
            className="group logo-float mt-8 bg-gradient-to-r from-teal to-violet text-white font-bold py-4 px-10 rounded-full text-lg flex items-center gap-3 transition-all duration-300 hover:shadow-lg hover:shadow-teal/40"
          >
            <span>{t('exploreTheStory')}</span>
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 transition-transform duration-300 ease-in-out group-hover:-translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
            </svg>
          </button>
          <p className="mt-4 text-base text-text-light">{t('mainQuote')}</p>
        </div>

        {/* Features Section */}
        <div className="w-full max-w-7xl mx-auto pb-8 pt-4">
            <div className="border-t border-border-light pt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6 items-stretch">
                <FeatureCard 
                    iconName="puzzle" 
                    title={t('navInteractive')} 
                    subtitle={quizSubtitle}
                    onClick={() => scrollToRef(quizRef)} 
                />
                <FeatureCard 
                    iconName="bot-stars" 
                    title={t('quickAccessChatbot')} 
                    subtitle={t('chatbotSubtitle')} 
                    onClick={() => scrollToRef(chatbotRef)} 
                />
                <FeatureCard 
                    iconName="studio" 
                    title={t('quickAccessStudio')} 
                    subtitle={t('studioSubtitle')} 
                    onClick={() => scrollToRef(studioRef)} 
                />
                <FeatureCard 
                    iconName="grid" 
                    title={t('quickAccessExplore')} 
                    subtitle={t('exploreProjectSections')}
                    onClick={() => scrollToRef(exploreRef)} 
                />
                 <FeatureCard 
                    iconName="info-circle" 
                    title={t('quickAccessAbout')} 
                    subtitle={t('aboutSubtitle')} 
                    onClick={() => navigateTo('about')} 
                />
            </div>
        </div>
      </div>

      {/* Sections Below the Fold */}
       <AnimatedSection sectionRef={quizRef} className="pt-16 pb-8">
        <InteractiveZone navigateTo={navigateTo} />
      </AnimatedSection>
      <SectionSeparator />
      <AnimatedSection sectionRef={chatbotRef} className="pt-8 pb-8">
        <Chatbot />
      </AnimatedSection>
      <SectionSeparator />
      <AnimatedSection sectionRef={studioRef} className="pt-8 pb-8">
        <ImageStudio />
      </AnimatedSection>
      <SectionSeparator />
      <AnimatedSection className="pt-8 pb-8">
        <Testimonials />
      </AnimatedSection>
      <SectionSeparator />
      <AnimatedSection sectionRef={exploreRef} className="pt-8">
        <LandingNavGrid navigateTo={navigateTo} />
      </AnimatedSection>
      
    </>
  );
};

export default LandingPage;