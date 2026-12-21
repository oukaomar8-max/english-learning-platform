import PresentationControls from '../components/PresentationControls.jsx';
import presentation from '../data/presentation.js';

export default function PresentationPage({ page, onPageChange, copy }) {
  const pageUrl = page === 1 ? presentation.url : `${presentation.url}#${page}`;

  return (
    <main className="presentation-page">
      <div className="presentation-viewer">
        <div className="canva-frame">
          <iframe title={copy.iframeTitle} src={pageUrl} allowFullScreen />
        </div>
        <PresentationControls
          page={page}
          pageCount={presentation.pageCount}
          onPageChange={onPageChange}
          copy={copy}
        />
      </div>
    </main>
  );
}
