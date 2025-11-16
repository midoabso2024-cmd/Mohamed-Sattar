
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
      <button onClick={onBack} className="mb-8 bg-gradient-to-r from-teal to-violet text-white font-bold py-2 px-6 rounded-full transition-all duration-300 hover:shadow-lg hover:shadow-teal/40 hover:scale-105">
        &larr; {t('backToArchive')}
      </button>
      
      <article className="bg-surface/50 backdrop-blur-lg border border-border-light p-6 md:p-8 rounded-2xl shadow-xl">
        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 mb-6">
            <div 
              style={{backgroundImage: 'radial-gradient(circle, rgba(59, 130, 246, 0.1) 0%, rgba(59, 130, 246, 0) 100%)'}}
              className="w-20 h-20 rounded-full flex items-center justify-center flex-shrink-0"
            >
                <Icon name={`chapter-${chapter.id}` as IconName} className="h-10 w-10" />
            </div>
            <div className="flex-grow">
                <h1 className="text-3xl md:text-4xl font-bold text-text-dark">{chapter.title}</h1>
            </div>
        </div>

         <div className="mb-8 text-center">
            <a 
              href="https://www.facebook.com/offlinemeegypt"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block bg-gradient-to-r from-teal to-violet text-white font-bold py-3 px-8 rounded-full transition-all duration-300 hover:shadow-lg hover:shadow-teal/40 hover:scale-105"
            >
                {t('watchIllustratedStory')}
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

      {/* Navigation */}
      <div className="mt-12 space-y-8">
        <div className="flex justify-between items-center gap-4">
          <button 
            onClick={onPrev} 
            disabled={!hasPrev}
            className="flex items-center gap-2 bg-gradient-to-r from-teal to-violet text-white font-bold py-2 px-4 rounded-full transition-all duration-300 hover:shadow-lg hover:shadow-teal/40 hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <Icon name="arrow-right" className="h-5 w-5" />
            <span>{t('prevChapter')}</span>
          </button>
          <button 
            onClick={onNext} 
            disabled={!hasNext}
            className="flex items-center gap-2 bg-gradient-to-r from-teal to-violet text-white font-bold py-2 px-4 rounded-full transition-all duration-300 hover:shadow-lg hover:shadow-teal/40 hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <span>{t('nextChapter')}</span>
            <Icon name="arrow-left" className="h-5 w-5" />
          </button>
        </div>

        <div>
            <h3 className="text-xl font-bold text-center mb-4 text-text-dark">{t('allChapters')}</h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {allChapters.map(c => (
                    <button 
                        key={c.id}
                        onClick={() => onSelectChapter(c)}
                        className={`p-3 rounded-lg text-center transition-colors disabled:opacity-70 ${
                            c.id === chapter.id 
                            ? 'bg-gradient-to-r from-teal to-violet text-white font-bold shadow-lg' 
                            : 'bg-surface/50 text-text-dark hover:bg-white/10 shadow-md'
                        }`}
                    >
                        <span className="font-mono text-sm opacity-70">{t('chapterLabel', { id: c.id })}</span>
                        <span className="block text-sm font-semibold mt-1 truncate" title={c.title}>{c.title.split(/:(.+)/s)[1] || c.title}</span>
                    </button>
                ))}
            </div>
        </div>
      </div>
    </div>
  );
};

export default StoryChapterViewer;
