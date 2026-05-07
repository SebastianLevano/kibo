export function KiboCharacter({ mood = "happy", tiny = false }) {
  return (
    <svg
      className={tiny ? "kibo-avatar tiny" : "kibo-avatar"}
      viewBox="0 0 120 120"
      role="img"
      aria-label="Kibo"
    >
      <defs>
        <radialGradient id="kiboBody" cx="35%" cy="28%" r="70%">
          <stop offset="0%" stopColor="#fffbd0" />
          <stop offset="52%" stopColor="#79d67a" />
          <stop offset="100%" stopColor="#279065" />
        </radialGradient>
      </defs>
      <path
        className="kibo-leaf left"
        d="M38 24C25 11 17 7 10 9c2 13 10 23 26 28z"
        fill="#2fbf72"
      />
      <path
        className="kibo-leaf right"
        d="M82 24c13-13 21-17 28-15-2 13-10 23-26 28z"
        fill="#47c88a"
      />
      <path
        d="M24 63c0-25 16-42 36-42s36 17 36 42c0 29-15 43-36 43S24 92 24 63z"
        fill="url(#kiboBody)"
      />
      <circle cx="45" cy="60" r="7" fill="#1f3d36" />
      <circle cx="75" cy="60" r="7" fill="#1f3d36" />
      <circle cx="47" cy="57" r="2" fill="#ffffff" />
      <circle cx="77" cy="57" r="2" fill="#ffffff" />
      {mood === "worried" ? (
        <path d="M48 82c8-8 16-8 24 0" fill="none" stroke="#1f3d36" strokeWidth="5" strokeLinecap="round" />
      ) : (
        <path d="M47 78c8 9 18 9 26 0" fill="none" stroke="#1f3d36" strokeWidth="5" strokeLinecap="round" />
      )}
      <circle cx="60" cy="29" r="7" fill="#ffe47a" className="kibo-spark" />
    </svg>
  );
}
