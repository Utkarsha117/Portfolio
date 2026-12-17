export default function SectionCard({
  children,
  className = '',
  variant = 'surface',
  hoverable = true,
}) {
  const surfaceClass = variant === 'dark' ? 'editorial-card-dark' : 'editorial-card';
  const hoverReset = hoverable ? '' : 'hover:!transform-none';

  return (
    <div className={`rounded-2xl p-6 sm:p-7 ${surfaceClass} ${hoverReset} ${className}`}>
      {children}
    </div>
  );
}
