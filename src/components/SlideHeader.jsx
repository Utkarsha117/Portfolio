export default function SlideHeader({ badge, title, subtitle }) {
  const words = title.trim().split(' ');
  const leading = words.slice(0, -1).join(' ');
  const lastWord = words[words.length - 1] || '';

  return (
    <div className="mb-12 text-center sm:mb-16">
      <span className="mb-3 inline-block font-mono text-xs font-semibold uppercase tracking-[0.25em] text-[#D4AF70] sm:text-sm">
        {badge}
      </span>
      <h2 className="section-heading font-display text-[#F5F1E8]">
        {leading && <span>{leading} </span>}
        <span className="text-gold-gradient">{lastWord}</span>
      </h2>
      <div className="mx-auto mt-4 h-[2px] w-20 rounded-full bg-gradient-to-r from-transparent via-[#D4AF70] to-transparent" />
      {subtitle && (
        <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-[#B8B4AD] sm:text-base">
          {subtitle}
        </p>
      )}
    </div>
  );
}
