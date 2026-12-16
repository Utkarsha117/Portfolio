export default function SectionCard({
  children,
  className = '',
  hoverable = true,
}) {
  const hoverReset = hoverable ? '' : 'hover:!transform-none';

  return (
    <div className={`luxury-card rounded-2xl p-6 sm:p-7 ${hoverReset} ${className}`}>
      {children}
    </div>
  );
}
