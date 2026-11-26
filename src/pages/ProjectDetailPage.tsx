import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react';
import { Link, useParams } from 'react-router-dom';
import { PageWrapper } from '../components/layout/PageWrapper';
import { AssetFrame } from '../components/ui/AssetFrame';
import { useLanguage } from '../context/LanguageContext';
import { projectsList } from '../data/projects';
import { uiStrings } from '../data/ui';

export function ProjectDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const { lang } = useLanguage();

  const currentIndex = projectsList.findIndex((item) => item.slug === slug);
  const project = currentIndex >= 0 ? projectsList[currentIndex] : undefined;

  if (!project) {
    return (
      <PageWrapper title="404">
        <div className="rounded-2xl border border-editorial-border bg-editorial-surface p-10 text-center">
          <p className="text-sm font-semibold uppercase tracking-widest text-editorial-accent">404</p>
          <h1 className="mt-2 font-display text-2xl font-semibold text-editorial-ink">
            {uiStrings.nav.portfolio[lang]}
          </h1>
          <Link
            to="/portfolio"
            className="mt-6 inline-flex items-center gap-2 rounded-lg bg-editorial-ink px-5 py-2.5 text-sm font-medium text-white hover:bg-editorial-accent"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            {uiStrings.portfolio.backToPortfolio[lang]}
          </Link>
        </div>
      </PageWrapper>
    );
  }

  const prevProject = currentIndex > 0 ? projectsList[currentIndex - 1] : null;
  const nextProject =
    currentIndex < projectsList.length - 1 ? projectsList[currentIndex + 1] : null;

  return (
    <PageWrapper title={project.title[lang]} description={project.subtitle[lang]}>
      <Link
        to="/portfolio"
        className="mb-8 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.1em] text-editorial-slate transition-colors hover:text-editorial-accent"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        {uiStrings.portfolio.backToPortfolio[lang]}
      </Link>

      <header className="border-b border-editorial-border pb-10">
        <p className="mb-3 text-xs font-semibold uppercase tracking-[0.14em] text-editorial-accent">
          {project.indexNumber} / {project.categoryLabel[lang]}
        </p>
        <h1 className="max-w-4xl font-display text-3xl font-semibold tracking-tight text-editorial-ink md:text-5xl">
          {project.title[lang]}
        </h1>
        <p className="mt-4 max-w-3xl text-base leading-relaxed text-editorial-slate md:text-lg">
          {project.subtitle[lang]}
        </p>

        <dl className="mt-8 grid gap-4 rounded-2xl border border-editorial-border bg-editorial-surface p-6 sm:grid-cols-3">
          <div>
            <dt className="text-xs font-semibold uppercase tracking-[0.1em] text-editorial-muted">
              {uiStrings.portfolio.roleLabel[lang]}
            </dt>
            <dd className="mt-1 text-sm font-medium text-editorial-ink">{project.role[lang]}</dd>
          </div>
          <div>
            <dt className="text-xs font-semibold uppercase tracking-[0.1em] text-editorial-muted">
              {uiStrings.portfolio.orgLabel[lang]}
            </dt>
            <dd className="mt-1 text-sm font-medium text-editorial-ink">{project.organization}</dd>
          </div>
          <div>
            <dt className="text-xs font-semibold uppercase tracking-[0.1em] text-editorial-muted">
              {uiStrings.portfolio.periodLabel[lang]}
            </dt>
            <dd className="mt-1 text-sm font-medium tabular-nums text-editorial-ink">
              {project.period[lang]}
            </dd>
          </div>
        </dl>
      </header>

      <div className="grid gap-10 py-12 lg:grid-cols-12">
        <div className="space-y-10 lg:col-span-8">
          <section>
            <h2 className="font-display text-xl font-semibold text-editorial-ink">
              {uiStrings.portfolio.overviewLabel[lang]}
            </h2>
            <p className="mt-3 text-base leading-relaxed text-editorial-slate">
              {project.overview[lang]}
            </p>
          </section>

          <section>
            <h2 className="font-display text-xl font-semibold text-editorial-ink">
              {uiStrings.portfolio.responsibilitiesLabel[lang]}
            </h2>
            <ul className="mt-4 space-y-3 text-sm leading-relaxed text-editorial-ink md:text-base">
              {project.responsibilities[lang].map((item, idx) => (
                <li key={idx} className="flex gap-3">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-editorial-accent" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </section>

          <section>
            <h2 className="mb-4 font-display text-xl font-semibold text-editorial-ink">
              {uiStrings.portfolio.assetsLabel[lang]}
            </h2>
            <div className="space-y-6">
              {project.assets.map((asset) => (
                <AssetFrame key={asset.id} asset={asset} />
              ))}
            </div>
          </section>
        </div>

        <aside className="space-y-6 lg:col-span-4">
          <div className="rounded-2xl border border-editorial-border bg-editorial-surface p-6">
            <h3 className="text-xs font-semibold uppercase tracking-[0.12em] text-editorial-muted">
              {uiStrings.portfolio.deliverablesLabel[lang]}
            </h3>
            <ul className="mt-3 space-y-2 text-sm text-editorial-ink">
              {project.deliverables[lang].map((item, idx) => (
                <li key={idx} className="border-b border-editorial-border pb-2 last:border-b-0 last:pb-0">
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-2xl border border-editorial-border bg-editorial-surface p-6">
            <h3 className="text-xs font-semibold uppercase tracking-[0.12em] text-editorial-muted">
              {uiStrings.portfolio.toolsLabel[lang]}
            </h3>
            <div className="mt-3 flex flex-wrap gap-2">
              {project.tools.map((tool) => (
                <span
                  key={tool}
                  className="rounded-md border border-editorial-border bg-editorial-bg px-2.5 py-1 text-xs font-medium text-editorial-slate"
                >
                  {tool}
                </span>
              ))}
            </div>
          </div>

          <div className="rounded-2xl border border-editorial-border bg-editorial-surface p-6">
            <h3 className="text-xs font-semibold uppercase tracking-[0.12em] text-editorial-muted">
              {uiStrings.portfolio.linksLabel[lang]}
            </h3>
            <div className="mt-3 space-y-2.5">
              {project.externalLinks.map((ext, idx) =>
                ext.url ? (
                  <a
                    key={idx}
                    href={ext.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between rounded-lg border border-editorial-border bg-editorial-bg px-3.5 py-2.5 text-sm font-medium text-editorial-ink transition-colors hover:border-editorial-accent hover:text-editorial-accent"
                  >
                    <span>{ext.label[lang]}</span>
                    <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                  </a>
                ) : (
                  <p key={idx} className="text-xs text-editorial-muted">
                    {uiStrings.portfolio.linkPending[lang]}
                  </p>
                )
              )}
            </div>
          </div>
        </aside>
      </div>

      {/* Previous / Next Navigation */}
      <nav
        aria-label="Project pagination"
        className="grid gap-4 border-t border-editorial-border pt-8 sm:grid-cols-2"
      >
        <div>
          {prevProject && (
            <Link
              to={`/portfolio/${prevProject.slug}`}
              className="block rounded-xl border border-editorial-border bg-editorial-surface p-5 transition-colors hover:border-editorial-accent"
            >
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.1em] text-editorial-muted">
                <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                {uiStrings.portfolio.prevProject[lang]}
              </span>
              <p className="mt-1.5 font-display text-base font-semibold text-editorial-ink">
                {prevProject.title[lang]}
              </p>
            </Link>
          )}
        </div>
        <div>
          {nextProject && (
            <Link
              to={`/portfolio/${nextProject.slug}`}
              className="block rounded-xl border border-editorial-border bg-editorial-surface p-5 text-right transition-colors hover:border-editorial-accent"
            >
              <span className="inline-flex items-center justify-end gap-1.5 text-xs font-semibold uppercase tracking-[0.1em] text-editorial-muted">
                {uiStrings.portfolio.nextProject[lang]}
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </span>
              <p className="mt-1.5 font-display text-base font-semibold text-editorial-ink">
                {nextProject.title[lang]}
              </p>
            </Link>
          )}
        </div>
      </nav>
    </PageWrapper>
  );
}
