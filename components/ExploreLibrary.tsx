
import React, { useState } from 'react';
import type { Article } from '../types';
import { useLanguage } from '../contexts/LanguageContext';
import Icon, { IconName } from './Icon';

type Category = 'all' | 'articles' | 'stories';

interface ExploreLibraryProps {
    articles: Article[];
    onSelectArticle: (article: Article) => void;
}

const CategoryButton: React.FC<{
    onClick: () => void;
    isActive: boolean;
    children: React.ReactNode;
}> = ({ onClick, isActive, children }) => (
    <button
        onClick={onClick}
        className={`px-6 py-2 font-bold rounded-full border transition-all duration-300 ${
            isActive 
            ? 'bg-teal/20 text-teal border-teal' 
            : 'bg-surface text-text-light border-border-light hover:bg-border-light hover:text-text-dark'
        }`}
    >
        {children}
    </button>
);

const ArticleCardIcon: React.FC<{ articleId: number }> = ({ articleId }) => {
    const iconMap: { [key: number]: IconName } = {
        1: 'article-psychology',
        2: 'article-detox',
        3: 'article-bluelight',
        4: 'article-minimalism',
        5: 'article-fomo',
        6: 'article-nature',
        7: 'article-dumbphone',
        8: 'article-hobbies',
    };
    const iconName = iconMap[articleId] || 'article-default';
    return <Icon name={iconName} className="h-6 w-6 text-teal" />;
};

const ExploreLibrary: React.FC<ExploreLibraryProps> = ({ articles, onSelectArticle }) => {
    const { t } = useLanguage();
    const [activeCategory, setActiveCategory] = useState<Category>('all');

    const filteredArticles = activeCategory === 'all'
        ? articles
        : articles.filter(article => article.category === activeCategory);

    return (
        <div className="space-y-12">
            <div className="text-center">
                <h2 className="text-3xl md:text-4xl font-bold text-text-dark uppercase tracking-wider">{t('libraryTitle')}</h2>
                <p className="mt-2 text-lg text-text-light">{t('librarySubtitle')}</p>
            </div>

            <div className="flex justify-center items-center gap-2 md:gap-4 flex-wrap">
                <CategoryButton onClick={() => setActiveCategory('all')} isActive={activeCategory === 'all'}>{t('catAll')}</CategoryButton>
                <CategoryButton onClick={() => setActiveCategory('articles')} isActive={activeCategory === 'articles'}>{t('catArticles')}</CategoryButton>
                <CategoryButton onClick={() => setActiveCategory('stories')} isActive={activeCategory === 'stories'}>{t('catStories')}</CategoryButton>
            </div>

            <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
                {filteredArticles.map(article => (
                    <div key={article.id} className="bg-surface border border-border-light rounded-lg shadow-lg overflow-hidden group transform transition-transform duration-300 hover:-translate-y-2 hover:border-teal/30 flex flex-col">
                        <div className="p-6 flex flex-col flex-grow">
                            <div className="flex items-start gap-4 mb-4">
                                <div 
                                    className="w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0 bg-cream border border-border-light"
                                >
                                    <ArticleCardIcon articleId={article.id} />
                                </div>
                                <h3 className="text-lg md:text-xl font-bold text-text-dark flex-grow group-hover:text-teal transition-colors">{article.title}</h3>
                            </div>
                            <p className="text-text-light mb-4 text-sm">{t('byAuthor', { author: article.author })}</p>
                            <div className="mt-auto">
                                <button 
                                    onClick={() => onSelectArticle(article)} 
                                    className="group/btn relative overflow-hidden text-white font-bold py-2 px-5 rounded-full flex items-center gap-2 transition-all duration-300 hover:scale-105 hover:shadow-[0_0_15px_rgba(139,92,246,0.4)] text-sm w-fit"
                                >
                                    <div className="absolute inset-0 bg-gradient-to-r from-[#3b82f6] to-[#8b5cf6] opacity-100"></div>
                                    <div className="absolute inset-0 bg-gradient-to-r from-[#8b5cf6] to-[#3b82f6] opacity-0 group-hover/btn:opacity-100 transition-opacity duration-500"></div>
                                    <span className="relative z-10">{t('readMore')}</span>
                                    <div className="relative z-10 transition-transform duration-300 ease-in-out group-hover/btn:-translate-x-1">
                                         <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                                            <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
                                        </svg>
                                    </div>
                                </button>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default ExploreLibrary;
