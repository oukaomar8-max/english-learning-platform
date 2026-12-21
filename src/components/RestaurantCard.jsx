import presentation from '../data/presentation.js';

export default function RestaurantCard({ copy, onOpen }) {
  return (
    <button className="presentation-card" type="button" onClick={onOpen}>
      <span className="presentation-card-heading">
        <span className="presentation-unit">{copy.unit}</span>
        <span className="presentation-pages">{presentation.pageCount} {copy.pages}</span>
      </span>
      <span className="presentation-card-title">{copy.title}</span>
      <span className="presentation-card-description">{copy.level} · {copy.cardDescription}</span>
      <span className="presentation-card-action">{copy.openDocument} <span aria-hidden="true">→</span></span>
    </button>
  );
}
