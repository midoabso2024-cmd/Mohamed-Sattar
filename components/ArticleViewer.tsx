
import React from 'react';
import type { Article } from '../types';
import { useLanguage } from '../contexts/LanguageContext';
import Icon from './Icon';

interface ArticleViewerProps {
  article: Article;
  onBack: () => void;
}

const ArticleViewer: React.FC<ArticleViewerProps> = ({ article, onBack }) => {
  const { t } = useLanguage();
  return (
    <div className="max-w-5xl mx-auto animate-fade-in">
      <button onClick={onBack} className="mb-8 bg-gradient-to-r from-teal to-violet text-white font-bold py-2 px-6 rounded-full transition-all duration-300 hover:shadow-lg hover:shadow-teal/40 hover:scale-105">
        &larr; {t('backToLibrary')}
      </button>
      <article className="bg-surface/50 backdrop-blur-lg border border-border-light p-6 md:p-8 rounded-2xl shadow-xl">
        <div className="w-full h-64 md:h-80 bg-black/20 rounded-lg mb-6 flex items-center justify-center">
            <Icon 
              name={article.category === 'articles' ? 'article-default' : 'story-default'} 
              className="h-48 w-48 opacity-50"
            />
        </div>
        <h1 className="text-3xl md:text-4xl font-bold text-text-dark mb-2">{article.title}</h1>
        <p className="text-text-light mb-6">{t('byAuthor', { author: article.author })}</p>
        
        <div className="prose max-w-none text-text-dark/90 text-lg leading-relaxed">
          {article.content.split('\n').filter(p => p.trim() !== '').map((paragraph, index) => (
            <p key={index}>{paragraph}</p>
          ))}
        </div>
      </article>
    </div>
  );
};

export default ArticleViewer;