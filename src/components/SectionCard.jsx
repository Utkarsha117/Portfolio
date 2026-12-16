export default function SectionCard({
  children,
  className = '',
  variant = 'white',
  hoverable = true,
}) {
  const surface = variant === 'orange' ? 'glow-card glow-card-warm' : 'glow-card';
  const hoverReset = hoverable ? '' : 'hover:!transform-none';

  return (
    <div className={`rounded-2xl p-5 sm:p-7 ${surface} ${hoverReset} ${className}`}>
      {children}
    </div>
  );
}
