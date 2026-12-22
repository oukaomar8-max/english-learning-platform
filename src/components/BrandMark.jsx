export default function BrandMark() {
  return (
    <span className="brand-mark" aria-hidden="true">
      <svg viewBox="0 0 48 48">
        <circle cx="24" cy="24" r="20" />
        <path d="M4 24h40M24 4c6 5.5 9 12.2 9 20s-3 14.5-9 20M24 4c-6 5.5-9 12.2-9 20s3 14.5 9 20" />
        <rect x="13" y="16" width="22" height="16" rx="5" fill="#096a6a" stroke="none" />
        <text
          x="24"
          y="28"
          fill="#fff"
          textAnchor="middle"
          fontSize="10"
          fontWeight="800"
          stroke="none"
          fontFamily="system-ui, sans-serif"
        >
          EN
        </text>
      </svg>
    </span>
  );
}
