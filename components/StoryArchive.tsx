
import React from 'react';
import type { StoryChapter } from '../types';
import { useLanguage } from '../contexts/LanguageContext';
import CharacterProfiles from './CharacterProfiles';
import Icon, { IconName } from './Icon';

interface StoryArchiveProps {
  chapters: StoryChapter[];
  onSelectChapter: (chapter: StoryChapter) => void;
}

const StoryArchive: React.FC<StoryArchiveProps> = ({ chapters, onSelectChapter }) => {
  const { t } = useLanguage();

  const getChapterImage = (id: number) => {
      const images: {[key: number]: string} = {
          // Dramatic/Comic Style Images
          1: "https://images.unsplash.com/photo-1618336753974-aae8e04506aa?q=80&w=600&auto=format&fit=crop",
          2: "https://images.unsplash.com/photo-1550684848-fac1c5b4e853?q=80&w=600&auto=format&fit=crop",
          3: "https://images.unsplash.com/photo-1620641788421-7a1c342ea42e?q=80&w=600&auto=format&fit=crop",
          4: "https://images.unsplash.com/photo-1517849845537-4d257902454a?q=80&w=600&auto=format&fit=crop",
          5: "https://images.unsplash.com/photo-1518173946687-a4c8892bbd9f?q=80&w=600&auto=format&fit=crop",
          6: "https://images.unsplash.com/photo-1621193677201-53a6975f0cb5?q=80&w=600&auto=format&fit=crop",
          7: "https://images.unsplash.com/photo-1515634928627-2a4e0dae3ddf?q=80&w=600&auto=format&fit=crop",
          8: "https://images.unsplash.com/photo-1494548162494-384d6fa0d917?q=80&w=600&auto=format&fit=crop",
      };
      return images[id] || "https://images.unsplash.com/photo-1614726365723-49cfae950f29?q=80&w=600&auto=format&fit=crop";
  };

  return (
    <div className="max-w-5xl mx-auto space-y-12">
      
      <CharacterProfiles />

      <hr className="border-border-light my-12 opacity-50" />

      <div className="text-center">
        <h2 className="text-3xl md:text-4xl font-bold text-text-dark uppercase tracking-wider">{t('storyArchiveTitle')}</h2>
        <p className="mt-2 text-lg text-text-light">{t('storyArchiveSubtitle')}</p>
      </div>
      
      {/* 2-Column Grid */}
      <div className="grid grid-cols-2 gap-4 sm:gap-6">
        {chapters.map((chapter) => (
          <button 
            key={chapter.id}
            onClick={() => onSelectChapter(chapter)}
            className="flex flex-col bg-surface border border-border-light rounded-xl shadow-lg overflow-hidden group transition-all duration-300 hover:shadow-xl hover:border-teal/50 focus:outline-none focus:ring-2 focus:ring-teal hover:-translate-y-1 h-full"
          >
            {/* Top Section: Image (Fixed Height) */}
            <div className="relative w-full h-32 sm:h-40 bg-black overflow-hidden">
                <div 
                    className="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-110"
                    style={{ backgroundImage: `url(${getChapterImage(chapter.id)})` }}
                />
                {/* Gradient overlay at bottom of image to blend with text area */}
                <div className="absolute inset-0 bg-gradient-to-t from-surface via-transparent to-transparent opacity-90" />
                
                {/* Badge */}
                <div className="absolute top-2 right-2">
                    <span className="bg-black/70 text-teal text-[10px] font-bold px-2 py-1 rounded-full backdrop-blur-md border border-teal/20 shadow-sm">
                        {t('chapterLabel', { id: chapter.id })}
                    </span>
                </div>
            </div>

            {/* Bottom Section: Text Content (Solid Background) */}
            <div className="p-3 sm:p-4 flex flex-col flex-grow text-start w-full bg-surface">
                <h3 className="text-sm sm:text-lg font-bold text-text-dark group-hover:text-teal transition-colors duration-200 mb-2 leading-tight line-clamp-2">
                    {chapter.title.split(':')[1] || chapter.title}
                </h3>
                <p className="text-text-light text-[10px] sm:text-xs line-clamp-3 leading-relaxed">
                    {chapter.summary}
                </p>
                
                {/* Arrow appearing on hover */}
                <div className="mt-auto pt-3 flex justify-end opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-x-[-5px] group-hover:translate-x-0">
                     <Icon name="arrow-left" className="h-4 w-4 text-teal" />
                </div>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
};

export default StoryArchive;
