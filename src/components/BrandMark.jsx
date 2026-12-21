export default function BrandMark() {
  return (
    <span className="brand-mark" aria-hidden="true">
      <svg viewBox="0 0 48 48">
        <circle cx="24" cy="24" r="21" />
        <circle cx="24" cy="24" r="12" />
        <path d="M8 10v9a5 5 0 0 0 10 0v-9M13 10v9m0 5v14" />
        <path d="M36 10c-4 5-5 10-5 15h5V10zm0 15v13" />
      </svg>
    </span>
  );
}
