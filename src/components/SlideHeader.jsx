export default function SlideHeader({ badge, title, highlightWord, subtitle }) {
  return (
    <div className="mb-12 max-w-3xl">
      <p className="text-[11px] font-medium uppercase tracking-[0.24em] text-[#D4AF70]">
        {badge}
      </p>
      <h2 className="mt-2.5 font-serif-display text-3xl font-normal leading-tight tracking-[-0.01em] text-[#F5F1E8] sm:text-4xl lg:text-[2.75rem]">
        {title}{' '}
        {highlightWord && (
          <span className="italic text-[#D4AF70]">{highlightWord}</span>
        )}
      </h2>
      {subtitle && (
        <p className="mt-3 text-sm leading-[1.75] text-[#B8B4AD] sm:text-[15px]">
          {subtitle}
        </p>
      )}
    </div>
  );
}
