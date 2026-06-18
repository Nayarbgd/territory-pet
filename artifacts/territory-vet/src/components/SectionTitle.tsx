interface SectionTitleProps {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  centered?: boolean;
  lightText?: boolean;
}

export function SectionTitle({
  eyebrow,
  title,
  subtitle,
  centered = false,
  lightText = false,
}: SectionTitleProps) {
  return (
    <div className={`mb-10 md:mb-12 ${centered ? "text-center mx-auto" : ""} max-w-3xl`}>
      {eyebrow && (
        <div className="text-[#F0A500] uppercase tracking-widest text-xs md:text-sm font-bold mb-3">
          {eyebrow}
        </div>
      )}
      <h2
        className={`font-serif text-3xl sm:text-4xl md:text-5xl lg:text-6xl mb-4 leading-tight ${
          lightText ? "text-white" : "text-card-foreground"
        }`}
      >
        {title}
      </h2>
      {subtitle && (
        <p
          className={`text-base md:text-lg leading-relaxed ${
            lightText ? "text-white/80" : "text-muted-foreground"
          }`}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}
