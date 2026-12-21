const languages = ['en', 'fr'];

export default function LanguageSwitch({ copy, language, onChange }) {
  return (
    <div className="language-switch" role="group" aria-label={copy.language}>
      {languages.map((option) => (
        <button
          key={option}
          className={`language-option${language === option ? ' active' : ''}`}
          type="button"
          lang={option}
          aria-pressed={language === option}
          onClick={() => onChange(option)}
        >
          {option.toUpperCase()}
        </button>
      ))}
    </div>
  );
}
