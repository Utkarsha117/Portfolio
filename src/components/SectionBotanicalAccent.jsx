export default function SectionBotanicalAccent({ variant = 'about' }) {
  return (
    <div
      aria-hidden="true"
      className={`section-botanical-layer section-botanical-layer--${variant}`}
    />
  );
}
