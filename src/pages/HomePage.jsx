import RestaurantCard from '../components/RestaurantCard.jsx';

export default function HomePage({ onOpenPresentation, copy }) {
  return (
    <main className="home-page">
      <section className="home-intro">
        <p className="eyebrow">{copy.level} · {copy.unit}</p>
        <h1>{copy.title}</h1>
        <p>{copy.description}</p>
      </section>
      <RestaurantCard copy={copy} onOpen={onOpenPresentation} />
    </main>
  );
}
