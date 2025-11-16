

import React, { useState, useCallback, useEffect } from 'react';
import type { Section, Article, StoryChapter } from './types';
import Header from './components/Header';
import LandingPage from './components/LandingPage';
import StoryArchive from './components/StoryArchive';
import InsightsZone from './components/InsightsZone';
import InteractiveZone from './components/InteractiveZone';
import ExploreLibrary from './components/ExploreLibrary';
import Footer from './components/Footer';
import ArticleViewer from './components/ArticleViewer';
import StoryChapterViewer from './components/StoryChapterViewer';
import { LanguageProvider, useLanguage } from './contexts/LanguageContext';
import AboutProject from './components/AboutProject';

const AppContent: React.FC = () => {
  const [currentSection, setCurrentSection] = useState<Section>('home');
  const [viewingArticle, setViewingArticle] = useState<Article | null>(null);
  const [viewingChapter, setViewingChapter] = useState<StoryChapter | null>(null);
  
  const { t } = useLanguage();
  const chapters: StoryChapter[] = t('storyChapters');
  const articles: Article[] = t('articles');
  const baseTitle = 'Offline-Me: فصلت عشان أعيش';

  useEffect(() => {
    let sectionTitle = '';
    if (viewingArticle) {
        sectionTitle = viewingArticle.title;
    } else if (viewingChapter) {
        sectionTitle = viewingChapter.title;
    } else {
        sectionTitle = t(`pageTitle_${currentSection}`) || t('tagline');
    }
    document.title = sectionTitle ? `${sectionTitle} | ${baseTitle}` : baseTitle;
  }, [currentSection, viewingArticle, viewingChapter, t, baseTitle]);


  const clearView = () => {
    setViewingArticle(null);
    setViewingChapter(null);
  }

  const navigateTo = useCallback((section: Section) => {
    setCurrentSection(section);
    clearView();
    window.scrollTo(0, 0);
  }, []);

  const handleSelectArticle = (article: Article) => {
    setViewingArticle(article);
    setViewingChapter(null);
    window.scrollTo(0, 0);
  };
  
  const handleCloseView = () => {
    const previousArticleSection = viewingArticle ? 'explore' : null;
    const previousChapterSection = viewingChapter ? 'story' : null;
    clearView();
    if (previousArticleSection) {
      setCurrentSection(previousArticleSection);
    } else if (previousChapterSection) {
      setCurrentSection(previousChapterSection);
    }
  };

  const handleSelectChapter = (chapter: StoryChapter) => {
    setViewingChapter(chapter);
    setViewingArticle(null);
    window.scrollTo(0, 0);
  };

  const handleNextChapter = () => {
    if (!viewingChapter) return;
    const currentIndex = chapters.findIndex(c => c.id === viewingChapter.id);
    if (currentIndex < chapters.length - 1) {
      handleSelectChapter(chapters[currentIndex + 1]);
    }
  };

  const handlePrevChapter = () => {
    if (!viewingChapter) return;
    const currentIndex = chapters.findIndex(c => c.id === viewingChapter.id);
    if (currentIndex > 0) {
      handleSelectChapter(chapters[currentIndex - 1]);
    }
  };

  const renderContent = () => {
    if (viewingArticle) {
      return <ArticleViewer 
                article={viewingArticle} 
                onBack={handleCloseView} 
             />;
    }
    if (viewingChapter) {
        return <StoryChapterViewer 
            chapter={viewingChapter} 
            allChapters={chapters}
            onBack={handleCloseView} 
            onSelectChapter={handleSelectChapter}
            onNext={handleNextChapter}
            onPrev={handlePrevChapter}
        />;
    }
    
    switch (currentSection) {
      case 'home':
        return <LandingPage navigateTo={navigateTo} />;
      case 'story':
        return <StoryArchive chapters={chapters} onSelectChapter={handleSelectChapter} />;
      case 'insights':
        return <InsightsZone />;
      case 'interactive':
        return <LandingPage navigateTo={navigateTo} scrollToSection="quiz" />;
      case 'explore':
        return <ExploreLibrary articles={articles} onSelectArticle={handleSelectArticle} />;
      case 'about':
        return <AboutProject />;
      default:
        return <LandingPage navigateTo={navigateTo} />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Header 
        navigateTo={navigateTo} 
        currentSection={currentSection} 
      />
      <main className="flex-grow container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {renderContent()}
      </main>
      <Footer navigateTo={navigateTo} />
    </div>
  );
};


const App: React.FC = () => {
  return (
    <LanguageProvider>
      <AppContent />
    </LanguageProvider>
  );
}

export default App;