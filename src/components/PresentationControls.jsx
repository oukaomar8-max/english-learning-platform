export default function PresentationControls({ page, pageCount, onPageChange, copy }) {
  return (
    <nav className="presentation-controls" aria-label={copy.presentationPages}>
      <button className="btn" type="button" disabled={page === 1} onClick={() => onPageChange(-1)}>
        {copy.previous}
      </button>
      <span aria-live="polite">{copy.page} {page} {copy.of} {pageCount}</span>
      <button className="btn primary" type="button" disabled={page === pageCount} onClick={() => onPageChange(1)}>
        {copy.next}
      </button>
    </nav>
  );
}
