
import React from 'react';
import type { StoryChapter } from '../types';
import { useLanguage } from '../contexts/LanguageContext';
import CharacterProfiles from './CharacterProfiles';
import Icon, { IconName } from './Icon';

interface StoryArchiveProps {
  chapters: Omit<StoryChapter, 'fullContent'>[];
  onSelectChapter: (chapter: Omit<StoryChapter, 'fullContent'>) => void;
}

const StoryArchive: React.FC<StoryArchiveProps> = ({ chapters, onSelectChapter }) => {
  const { t } = useLanguage();

  return (
    <div className="max-w-5xl mx-auto space-y-12">
      <div className="bg-surface/50 backdrop-blur-lg border border-border-light rounded-2xl shadow-xl p-6 md:p-8 text-center mb-12">
        <img 
          src="https://scontent.fcai20-3.fna.fbcdn.net/v/t39.30808-6/581931622_122098457799122002_7184568126858717805_n.jpg?_nc_cat=100&ccb=1-7&_nc_sid=cc71e4&_nc_ohc=xeJVgiFVLwsQ7kNvwF681Zh&_nc_oc=AdlRFi3DLuKmIsa0_JVg0YNv0QmHrVD7LMut1sco1QjRHEfH3R37OpSTq4iKSxtyrvI&_zt=23&_nc_ht=scontent.fcai20-3.fna&_nc_gid=lJGVQFrqirTP4pFlv24exA&oh=00_AfgNGRjYt5-eikgrdP6gezjgbEV3e9nl7lzwcziH0OfVKA&oe=691D4E0A" 
          alt="Offline-Me Story Art" 
          className="rounded-md w-full h-auto max-h-80 object-cover mx-auto" 
        />
        <h2 className="text-3xl font-bold text-text-dark mt-4">{t('mainQuote')}</h2>
      </div>

      <CharacterProfiles />

      <hr className="border-border-light my-12" />

      <div className="text-center">
        <h2 className="text-4xl font-bold text-text-dark uppercase tracking-wider">{t('storyArchiveTitle')}</h2>
        <p className="mt-2 text-lg text-text-light">{t('storyArchiveSubtitle')}</p>
      </div>
      <div className="space-y-6">
        {chapters.map((chapter) => (
          <button 
            key={chapter.id}
            onClick={() => onSelectChapter(chapter)}
            className="w-full bg-surface/50 backdrop-blur-md border border-border-light rounded-lg shadow-lg overflow-hidden p-4 flex items-center gap-4 transition-all duration-300 hover:shadow-2xl hover:border-white/20 focus:outline-none focus:ring-2 focus:ring-teal focus:ring-opacity-50 text-start group hover:-translate-y-1"
          >
            <div 
              style={{backgroundImage: 'radial-gradient(circle, rgba(59, 130, 246, 0.1) 0%, rgba(59, 130, 246, 0) 100%)'}}
              className="w-16 h-16 rounded-full flex items-center justify-center flex-shrink-0"
            >
              <Icon name={`chapter-${chapter.id}` as IconName} className="h-8 w-8" />
            </div>
            <div className="flex-grow">
              <h3 className="text-xl font-bold text-text-dark group-hover:bg-gradient-to-r from-teal to-violet group-hover:text-transparent group-hover:bg-clip-text transition-all duration-200">{chapter.title}</h3>
              <p className="text-text-light text-sm mt-1">{chapter.summary}</p>
            </div>
            <div className="opacity-0 group-hover:opacity-100 transition-opacity transform group-hover:translate-x-1 duration-300">
                <Icon name="arrow-left" className="h-6 w-6" />
            </div>
          </button>
        ))}
      </div>
    </div>
  );
};

export default StoryArchive;