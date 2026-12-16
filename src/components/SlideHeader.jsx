export default function SlideHeader({ badge, title, subtitle }) {
  return (
    <div className="mb-12 max-w-2xl">
      <p className="text-xs font-medium uppercase tracking-[0.2em] text-[#D4AF70]">
        {badge}
      </p>
      <h2 className="mt-2.5 font-display text-2xl font-semibold tracking-[-0.02em] text-[#F5F1E8] sm:text-3xl">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-3 text-sm leading-[1.7] text-[#A9A49B] sm:text-[15px]">
          {subtitle}
        </p>
      )}
    </div>
  );
}
