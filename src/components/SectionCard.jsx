export default function SectionCard({
  children,
  className = '',
  variant = 'white',
  hoverable = true,
}) {
  const surface =
    variant === 'orange'
      ? 'bg-orange-50/80 border-orange-200'
      : 'bg-white border-orange-200/80';

  const hoverClasses = hoverable
    ? 'transition-all duration-300 hover:-translate-y-1 hover:border-orange-400 hover:shadow-lg hover:shadow-orange-500/10'
    : '';

  return (
    <div
      className={`rounded-2xl border p-5 shadow-sm shadow-orange-950/5 sm:p-6 ${surface} ${hoverClasses} ${className}`}
    >
      {children}
    </div>
  );
}
