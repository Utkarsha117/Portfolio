export default function SectionCard({
  children,
  className = '',
  surface = 'secondary',
  hoverable = true,
}) {
  const baseClass = surface === 'primary' ? 'editorial-card-alt' : 'editorial-card';
  const hoverReset = hoverable ? '' : 'hover:!transform-none';

  return (
    <div className={`rounded-xl p-6 sm:p-7 ${baseClass} ${hoverReset} ${className}`}>
      {children}
    </div>
  );
}
