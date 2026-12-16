interface PageHeaderProps {
  eyebrow: string;
  title: string;
  highlight: string;
  description: string;
  backgroundImage?: string;
}

export default function PageHeader({
  eyebrow,
  title,
  highlight,
  description,
  backgroundImage = "/images/corporate-office.jpg",
}: PageHeaderProps) {
  return (
    <section className="relative overflow-hidden bg-[#091428] pt-28 pb-16 text-white lg:pt-32 lg:pb-20">
      {/* Subtle Corporate Industry Photo Background */}
      <img
        src={backgroundImage}
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-20"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#091428] via-[#091428]/92 to-[#091428]/75"
      />

      <div className="relative z-20 mx-auto w-[min(1200px,92%)]">
        <div className="inline-flex items-center gap-2 rounded-full border border-sky-400/35 bg-sky-400/10 px-3.5 py-1.5 font-mono-tech text-xs font-semibold tracking-wider text-[#38bdf8] uppercase">
          <span className="h-2 w-2 rounded-full bg-[#38bdf8]" />
          {eyebrow}
        </div>
        <h1 className="font-display mt-5 mb-4 max-w-3xl text-[clamp(2rem,5vw,3.5rem)] leading-[1.14] font-bold tracking-tight text-white">
          {title}{" "}
          <span
            data-bot-target="pageheader"
            className="inline-block bg-gradient-to-r from-[#60a5fa] to-[#38bdf8] bg-clip-text py-0.5 text-transparent"
          >
            {highlight}
          </span>
        </h1>
        <p className="max-w-2xl text-base leading-relaxed text-slate-200 lg:text-lg">
          {description}
        </p>
      </div>
    </section>
  );
}
