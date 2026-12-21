import { useEffect, useState } from 'react';
import Header from './components/Header.jsx';
import HomePage from './pages/HomePage.jsx';
import PresentationPage from './pages/PresentationPage.jsx';
import translations from './data/translations.js';
import presentation from './data/presentation.js';

export default function App() {
  const [showPresentation, setShowPresentation] = useState(false);
  const [page, setPage] = useState(1);
  const [language, setLanguage] = useState('en');
  const copy = translations[language];

  useEffect(() => {
    document.title = copy.title;
  }, [copy.title]);

  const openPresentation = () => {
    setPage(1);
    setShowPresentation(true);
  };

  const closePresentation = () => setShowPresentation(false);

  const changePage = (direction) => {
    setPage((currentPage) =>
      Math.min(presentation.pageCount, Math.max(1, currentPage + direction))
    );
  };

  return (
    <div className="app-shell" lang={language}>
      <Header
        copy={copy}
        language={language}
        onLanguageChange={setLanguage}
        showBack={showPresentation}
        onBack={closePresentation}
      />
      {showPresentation ? (
        <PresentationPage page={page} onPageChange={changePage} copy={copy} />
      ) : (
        <HomePage onOpenPresentation={openPresentation} copy={copy} />
      )}
    </div>
  );
}
