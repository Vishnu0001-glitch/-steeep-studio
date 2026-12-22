export function Mark() {
  return (
    <svg
      viewBox="0 0 44 44"
      aria-hidden="true"
      fill="currentColor"
      className="mark"
    >
      {Array.from({ length: 12 }, (_, i) => i * 30).map((angle) => (
        <path
          key={angle}
          transform={"rotate(" + angle + " 22 22)"}
          d="M19.55 0H24.45L24 20H20Z"
        />
      ))}
      <circle cx="22" cy="22" r="4" />
    </svg>
  );
}
export function Signature() {
  return (
    <a href="#home" className="signature">
      <Mark />
      Steeep Studio
    </a>
  );
}
