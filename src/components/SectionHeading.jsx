export default function SectionHeading({
  eyebrow,
  title,
  description,
  align = "center",
  light = false,
}) {
  const isCentered = align === "center";

  return (
    <div
      className={
        isCentered ? "mx-auto max-w-3xl text-center" : "max-w-2xl text-left"
      }
    >
      {eyebrow && (
        <span
          className={`inline-flex items-center gap-2 rounded-full px-3.5 py-1 text-xs font-semibold uppercase tracking-wider ${
            light
              ? "bg-white/10 text-[#FF7A33] ring-1 ring-white/15"
              : "bg-[#FF5800]/10 text-[#FF5800] ring-1 ring-[#FF5800]/20"
          }`}
        >
          <span className="h-1.5 w-1.5 rounded-full bg-[#FF5800]" />
          {eyebrow}
        </span>
      )}
      <h2
        className={`mt-4 text-3xl font-bold tracking-tight sm:text-4xl lg:text-[2.5rem] lg:leading-[1.18] ${
          light ? "text-white" : "text-[#0C1B2E]"
        }`}
      >
        {title}
      </h2>
      {description && (
        <p
          className={`mt-4 text-base leading-relaxed sm:text-lg ${
            light ? "text-slate-300" : "text-slate-600"
          }`}
        >
          {description}
        </p>
      )}
    </div>
  );
}
