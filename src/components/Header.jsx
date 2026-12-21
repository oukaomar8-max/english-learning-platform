import BrandMark from './BrandMark.jsx';
import LanguageSwitch from './LanguageSwitch.jsx';

export default function Header({ copy, language, onLanguageChange, showBack, onBack }) {
  return (
    <header className="site-header">
      <div className="site-brand">
        <BrandMark />
        <span className="brand-copy">
          <strong>{copy.title}</strong>
          <span>{copy.brandSubtitle}</span>
        </span>
      </div>
      <div className="header-actions">
        <LanguageSwitch copy={copy} language={language} onChange={onLanguageChange} />
        {showBack && (
          <button className="back-button" type="button" onClick={onBack}>
            {copy.backHome}
          </button>
        )}
      </div>
    </header>
  );
}
