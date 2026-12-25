interface SectionHeaderProps {
  badge: string;
  title: string;
  titleAccent?: string;
  description?: string;
  centered?: boolean;
  className?: string;
}

export default function SectionHeader({
  badge,
  title,
  titleAccent,
  description,
  centered = false,
  className = '',
}: SectionHeaderProps) {
  return (
    <div
      className={`relative ${centered ? 'mx-auto max-w-2xl text-center' : 'max-w-2xl'} ${className}`}
    >
      <p className="mb-3 font-mono-tech text-xs font-semibold uppercase tracking-[0.14em] text-[var(--accent)]">
        {badge}
      </p>

      <h2 className="text-3xl font-bold tracking-[-0.03em] text-[var(--ink-primary)] sm:text-4xl lg:text-[2.5rem] lg:leading-[1.12]">
        {title}{' '}
        {titleAccent && <span className="text-[var(--accent)]">{titleAccent}</span>}
      </h2>

      {description && (
        <p
          className={`mt-4 max-w-[62ch] text-base leading-[1.65] text-[var(--ink-secondary)] sm:text-[17px] ${
            centered ? 'mx-auto' : ''
          }`}
        >
          {description}
        </p>
      )}
    </div>
  );
}
