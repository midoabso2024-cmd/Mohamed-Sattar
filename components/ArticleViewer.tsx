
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
      <button 
        onClick={onBack} 
        className="group relative overflow-hidden text-white font-bold py-2 px-6 rounded-full mb-8 flex items-center gap-2 transition-all duration-300 hover:scale-105 hover:shadow-[0_0_15px_rgba(139,92,246,0.4)]"
      >
        <div className="absolute inset-0 bg-gradient-to-r from-[#3b82f6] to-[#8b5cf6] opacity-100"></div>
        <div className="absolute inset-0 bg-gradient-to-r from-[#8b5cf6] to-[#3b82f6] opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
        {/* Back Arrow */}
        <span className="relative z-10 transition-transform duration-300 ease-in-out group-hover:translate-x-1">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
            </svg>
        </span>
        <span className="relative z-10">{t('backToLibrary')}</span>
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
