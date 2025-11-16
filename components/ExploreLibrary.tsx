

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
        className={`px-6 py-2 font-bold rounded-full transition-all duration-300 ${
            isActive ? 'bg-gradient-to-r from-teal to-violet text-white shadow-lg' : 'bg-surface/50 text-text-dark hover:bg-white/10'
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
    return <Icon name={iconName} className="h-6 w-6" />;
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
                <h2 className="text-4xl font-bold text-text-dark uppercase tracking-wider">{t('libraryTitle')}</h2>
                <p className="mt-2 text-lg text-text-light">{t('librarySubtitle')}</p>
            </div>

            <div className="flex justify-center items-center gap-2 md:gap-4 flex-wrap">
                <CategoryButton onClick={() => setActiveCategory('all')} isActive={activeCategory === 'all'}>{t('catAll')}</CategoryButton>
                <CategoryButton onClick={() => setActiveCategory('articles')} isActive={activeCategory === 'articles'}>{t('catArticles')}</CategoryButton>
                <CategoryButton onClick={() => setActiveCategory('stories')} isActive={activeCategory === 'stories'}>{t('catStories')}</CategoryButton>
            </div>

            <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
                {filteredArticles.map(article => (
                    <div key={article.id} className="bg-surface/50 backdrop-blur-md border border-border-light rounded-lg shadow-lg overflow-hidden group transform transition-transform duration-300 hover:-translate-y-2 flex flex-col">
                        <div className="p-6 flex flex-col flex-grow">
                            <div className="flex items-start gap-4 mb-4">
                                <div 
                                    style={{backgroundImage: 'radial-gradient(circle, rgba(59, 130, 246, 0.1) 0%, rgba(59, 130, 246, 0) 100%)'}}
                                    className="w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0"
                                >
                                    <ArticleCardIcon articleId={article.id} />
                                </div>
                                <h3 className="text-xl font-bold text-text-dark flex-grow">{article.title}</h3>
                            </div>
                            <p className="text-text-light mb-4 text-sm">{t('byAuthor', { author: article.author })}</p>
                            <div className="mt-auto">
                                <button onClick={() => onSelectArticle(article)} className="bg-gradient-to-r from-teal to-violet text-white font-bold py-2 px-5 rounded-full transition-all duration-300 hover:shadow-lg hover:shadow-teal/40 hover:scale-105 text-sm">
                                    {t('readMore')} &rarr;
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