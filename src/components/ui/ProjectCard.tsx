import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { PortfolioProject } from '../../types/portfolio';
import { useLanguage } from '../../context/LanguageContext';
import { uiStrings } from '../../data/ui';
import { AssetFrame } from './AssetFrame';

interface ProjectCardProps {
  project: PortfolioProject;
}

export function ProjectCard({ project }: ProjectCardProps) {
  const { lang } = useLanguage();
  const primaryAsset = project.assets[0];

  return (
    <article className="group flex flex-col justify-between rounded-2xl border border-editorial-border bg-editorial-surface p-5 transition-colors hover:border-editorial-accent/50 md:p-6">
      <div>
        <div className="mb-4 flex items-center justify-between gap-2">
          <span className="text-xs font-semibold uppercase tracking-[0.12em] text-editorial-accent">
            {project.indexNumber} / {project.categoryLabel[lang]}
          </span>
          <span className="text-xs tabular-nums text-editorial-muted">{project.period[lang]}</span>
        </div>

        {primaryAsset && <AssetFrame asset={primaryAsset} className="mb-5" />}

        <h2 className="font-display text-xl font-semibold tracking-tight text-editorial-ink transition-colors group-hover:text-editorial-accent md:text-2xl">
          <Link to={`/portfolio/${project.slug}`} className="focus:outline-none">
            {project.title[lang]}
          </Link>
        </h2>

        <p className="mt-2.5 text-sm leading-relaxed text-editorial-slate">
          {project.subtitle[lang]}
        </p>
      </div>

      <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-editorial-border pt-4">
        <div className="flex flex-wrap gap-1.5">
          {project.tools.slice(0, 3).map((tool) => (
            <span
              key={tool}
              className="rounded-md border border-editorial-border bg-editorial-bg px-2.5 py-1 text-[11px] font-medium text-editorial-slate"
            >
              {tool}
            </span>
          ))}
        </div>
        <Link
          to={`/portfolio/${project.slug}`}
          className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.08em] text-editorial-ink transition-colors hover:text-editorial-accent"
        >
          {uiStrings.portfolio.viewProject[lang]}
          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </div>
    </article>
  );
}
