
import React from 'react';
import type { StoryChapter } from '../types';
import { useLanguage } from '../contexts/LanguageContext';
import Icon, { IconName } from './Icon';

interface StoryChapterViewerProps {
  chapter: StoryChapter;
  allChapters: StoryChapter[];
  onBack: () => void;
  onSelectChapter: (chapter: StoryChapter) => void;
  onNext: () => void;
  onPrev: () => void;
}

const StoryChapterViewer: React.FC<StoryChapterViewerProps> = ({ chapter, allChapters, onBack, onSelectChapter, onNext, onPrev }) => {
  const { t } = useLanguage();
  const currentIndex = allChapters.findIndex(c => c.id === chapter.id);
  const hasPrev = currentIndex > 0;
  const hasNext = currentIndex < allChapters.length - 1;

  const paragraphs = chapter.fullContent.split('\n').filter(p => p.trim() !== '');

  return (
    <div className="max-w-5xl mx-auto animate-fade-in">
      <button 
        onClick={onBack} 
        className="group relative overflow-hidden text-white font-bold py-2 px-6 rounded-full mb-8 flex items-center gap-2 transition-all duration-300 hover:scale-105 hover:shadow-[0_0_15px_rgba(139,92,246,0.4)]"
      >
        <div className="absolute inset-0 bg-gradient-to-r from-[#3b82f6] to-[#8b5cf6] opacity-100"></div>
        <div className="absolute inset-0 bg-gradient-to-r from-[#8b5cf6] to-[#3b82f6] opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
        <span className="relative z-10 transition-transform duration-300 ease-in-out group-hover:translate-x-1">
             <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
            </svg>
        </span>
        <span className="relative z-10">{t('backToArchive')}</span>
      </button>
      
      <article className="bg-surface/50 backdrop-blur-lg border border-border-light p-6 md:p-8 rounded-2xl shadow-xl">
        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 mb-6">
            <div 
              style={{backgroundImage: 'radial-gradient(circle, rgba(59, 130, 246, 0.1) 0%, rgba(59, 130, 246, 0) 100%)'}}
              className="w-16 h-16 sm:w-20 sm:h-20 rounded-full flex items-center justify-center flex-shrink-0"
            >
                <Icon name={`chapter-${chapter.id}` as IconName} className="h-8 w-8 sm:h-10 sm:h-10" />
            </div>
            <div className="flex-grow">
                <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold text-text-dark">{chapter.title}</h1>
            </div>
        </div>

         <div className="mb-8 text-center">
            <a 
              href="https://www.facebook.com/offlinemeegypt"
              target="_blank"
              rel="noopener noreferrer"
              className="group relative overflow-hidden inline-flex items-center justify-center text-white font-bold py-3 px-8 rounded-full transition-all duration-300 hover:scale-105 hover:shadow-[0_0_15px_rgba(139,92,246,0.4)]"
            >
                <div className="absolute inset-0 bg-gradient-to-r from-[#3b82f6] to-[#8b5cf6] opacity-100"></div>
                <div className="absolute inset-0 bg-gradient-to-r from-[#8b5cf6] to-[#3b82f6] opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                <span className="relative z-10">{t('watchIllustratedStory')}</span>
                <span className="relative z-10 transition-transform duration-300 ease-in-out group-hover:-translate-x-1">
                     <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
                    </svg>
                </span>
            </a>
        </div>
        
        <div className="story-prose text-text-dark/90">
          {paragraphs.map((paragraph, index) => (
            <React.Fragment key={index}>
              <p>{paragraph}</p>
              {index < paragraphs.length -1 && <p className="separator"></p>}
            </React.Fragment>
          ))}
        </div>
      </article>

      {/* Redesigned Navigation Bar */}
      <div className="mt-12 flex flex-col items-center">
         <h3 className="text-sm md:text-base font-bold text-text-light uppercase tracking-wider mb-4">{t('allChapters')}</h3>
         
         <div className="flex items-center justify-center gap-2 sm:gap-4 bg-surface border border-border-light rounded-full p-2 sm:p-3 shadow-xl w-fit max-w-full overflow-x-auto no-scrollbar">
            
            <button 
                onClick={onPrev} 
                disabled={!hasPrev}
                className="p-2 sm:p-3 rounded-full bg-cream hover:bg-border-light text-teal disabled:opacity-30 disabled:cursor-not-allowed transition-all duration-200 flex-shrink-0"
                title={t('prevChapter')}
            >
                <Icon name="arrow-right" className="h-5 w-5 sm:h-6 sm:w-6" />
            </button>

            <div className="flex items-center gap-1 sm:gap-2">
                {allChapters.map(c => {
                    const isActive = c.id === chapter.id;
                    return (
                        <button 
                            key={c.id}
                            onClick={() => onSelectChapter(c)}
                            className={`w-8 h-8 sm:w-10 sm:h-10 flex items-center justify-center rounded-full text-sm sm:text-base font-bold transition-all duration-300 flex-shrink-0 ${
                                isActive 
                                ? 'bg-gradient-to-r from-[#3b82f6] to-[#8b5cf6] text-white shadow-lg scale-110 ring-2 ring-offset-2 ring-offset-surface ring-blue-500/50' 
                                : 'text-text-light hover:bg-white/10 hover:text-white'
                            }`}
                        >
                            {c.id}
                        </button>
                    );
                })}
            </div>

            <button 
                onClick={onNext} 
                disabled={!hasNext}
                className="p-2 sm:p-3 rounded-full bg-cream hover:bg-border-light text-teal disabled:opacity-30 disabled:cursor-not-allowed transition-all duration-200 flex-shrink-0"
                title={t('nextChapter')}
            >
                <Icon name="arrow-left" className="h-5 w-5 sm:h-6 sm:w-6" />
            </button>

         </div>
      </div>
    </div>
  );
};

export default StoryChapterViewer;
