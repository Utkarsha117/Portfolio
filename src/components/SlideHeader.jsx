export default function SlideHeader({ badge, title, subtitle }) {
  return (
    <div className="mb-6 sm:mb-8">
      <span className="inline-flex items-center gap-2 rounded-full border border-orange-200 bg-orange-50 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-orange-600">
        <span className="h-1.5 w-1.5 rounded-full bg-orange-500" />
        {badge}
      </span>
      <h2 className="mt-3 font-display text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl lg:text-4xl">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-600 sm:text-base">
          {subtitle}
        </p>
      )}
    </div>
  );
}
