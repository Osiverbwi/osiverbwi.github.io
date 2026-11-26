import { ReactNode } from 'react';

interface SectionHeaderProps {
  eyebrow: string;
  title: string;
  subtitle?: string;
  action?: ReactNode;
}

export function SectionHeader({ eyebrow, title, subtitle, action }: SectionHeaderProps) {
  return (
    <div className="mb-10 flex flex-col justify-between gap-6 border-b border-editorial-border pb-8 md:mb-14 md:flex-row md:items-end">
      <div className="max-w-2xl">
        <p className="mb-2 text-xs font-semibold uppercase tracking-[0.14em] text-editorial-accent">
          {eyebrow}
        </p>
        <h1 className="font-display text-3xl font-semibold tracking-tight text-editorial-ink md:text-5xl">
          {title}
        </h1>
        {subtitle && (
          <p className="mt-4 text-base leading-relaxed text-editorial-slate md:text-lg">{subtitle}</p>
        )}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  );
}
