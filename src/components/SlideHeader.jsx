export default function SlideHeader({ badge, title, highlightWord, subtitle }) {
  return (
    <div className="mb-12 max-w-3xl sm:mb-14">
      <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-[#A7BCE0]">
        {badge}
      </p>
      <h2 className="mt-2.5 font-heading text-2xl font-semibold leading-[1.2] tracking-[-0.02em] text-[#F1F4F8] sm:text-3xl lg:text-[2.25rem]">
        {title}{' '}
        {highlightWord && (
          <span className="text-[#A7BCE0]">{highlightWord}</span>
        )}
      </h2>
      {subtitle && (
        <p className="mt-3.5 max-w-2xl text-sm leading-[1.75] text-[#B8C2D1] sm:text-[15px]">
          {subtitle}
        </p>
      )}
    </div>
  );
}
