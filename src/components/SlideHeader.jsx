export default function SlideHeader({ badge, title, subtitle }) {
  const words = title.trim().split(' ');
  const leading = words.slice(0, -1).join(' ');
  const lastWord = words[words.length - 1] || '';

  return (
    <div className="mb-10 text-center sm:mb-12">
      <span className="mb-3 inline-block font-mono text-xs font-semibold uppercase tracking-[0.25em] text-orange-600 sm:text-sm">
        {badge}
      </span>
      <h2 className="section-heading font-display text-slate-900">
        {leading && <span>{leading} </span>}
        <span className="text-gradient">{lastWord}</span>
      </h2>
      <div className="mx-auto mt-4 h-1 w-20 rounded-full bg-gradient-to-r from-orange-500 via-amber-500 to-orange-400" />
      {subtitle && (
        <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-slate-600 sm:text-base">
          {subtitle}
        </p>
      )}
    </div>
  );
}
