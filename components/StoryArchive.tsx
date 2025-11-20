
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

  const getChapterImage = (chapter: StoryChapter) => {
      // Priority 1: Use the first image from the chapter's comic panels if available
      if (chapter.images && chapter.images.length > 0) {
          return chapter.images[0];
      }

      // Priority 2: Fallback to hardcoded placeholders based on ID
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
      return images[chapter.id] || "https://images.unsplash.com/photo-1614726365723-49cfae950f29?q=80&w=600&auto=format&fit=crop";
  };

  const getChapterBadgeLabel = (id: number) => {
      const badges: {[key: number]: string} = {
          1: "الفصل الأول",
          2: "الفصل الثاني",
          3: "الفصل الثالث",
          4: "الفصل الرابع",
          5: "الفصل الخامس",
          6: "الفصل السادس",
          7: "الفصل السابع",
          8: "الفصل الثامن",
      };
      return badges[id] || t('chapterLabel', { id });
  };

  return (
    <div className="max-w-7xl mx-auto space-y-12">
      
      <div className="text-center">
        <h2 className="text-3xl md:text-4xl font-bold text-text-dark uppercase tracking-wider">{t('storyArchiveTitle')}</h2>
        <p className="mt-2 text-lg text-text-light">{t('storyArchiveSubtitle')}</p>
      </div>
      
      {/* Modified Grid: Optimized for A4 Portrait Cards */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
        {chapters.map((chapter) => (
          <button 
            key={chapter.id}
            onClick={() => onSelectChapter(chapter)}
            className="flex flex-col bg-surface border border-border-light rounded-xl shadow-lg overflow-hidden group transition-all duration-300 hover:shadow-xl hover:border-teal/50 focus:outline-none focus:ring-2 focus:ring-teal hover:-translate-y-2 h-full"
          >
            {/* Image Container: A4 Portrait Aspect Ratio (210/297 approx 0.707) */}
            <div className="relative w-full aspect-[210/297] bg-black overflow-hidden">
                <div 
                    className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
                    style={{ backgroundImage: `url(${getChapterImage(chapter)})` }}
                />
                
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-60" />
                
                {/* Badge - Positioned Bottom Right, Blue-Purple Gradient, Rounded */}
                <div className="absolute bottom-3 right-3 z-10">
                    <span className="inline-block bg-gradient-to-r from-[#3b82f6] to-[#8b5cf6] text-white text-lg font-bold px-4 py-1.5 rounded-full border border-white/10 shadow-lg">
                        {getChapterBadgeLabel(chapter.id)}
                    </span>
                </div>

                {/* Play Icon overlay on hover */}
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-black/20 backdrop-blur-[2px]">
                    <div className="bg-teal/90 rounded-full p-3 shadow-lg transform scale-50 group-hover:scale-100 transition-transform duration-300">
                         <Icon name="arrow-left" className="h-8 w-8 text-white" />
                    </div>
                </div>
            </div>

            {/* Bottom Section: Text Content */}
            <div className="p-3 sm:p-4 flex flex-col flex-grow text-start w-full bg-surface border-t border-border-light">
                <h3 className="text-base sm:text-lg font-bold text-text-dark group-hover:text-teal transition-colors duration-200 mb-1 leading-tight line-clamp-2">
                    {chapter.title.split(':')[1] || chapter.title}
                </h3>
                <p className="text-text-light text-xs sm:text-sm line-clamp-2 leading-relaxed opacity-80">
                    {chapter.summary}
                </p>
            </div>
          </button>
        ))}
      </div>

      <hr className="border-border-light my-12 opacity-50" />

      <CharacterProfiles />
      
    </div>
  );
};

export default StoryArchive;
