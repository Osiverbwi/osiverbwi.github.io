import { ArrowRight, ArrowUpRight, Award } from 'lucide-react';
import { Link } from 'react-router-dom';
import { PageWrapper } from '../components/layout/PageWrapper';
import { ProjectCard } from '../components/ui/ProjectCard';
import { useLanguage } from '../context/LanguageContext';
import { expertisePillars } from '../data/expertise';
import { profileData } from '../data/profile';
import { projectsList } from '../data/projects';
import { recognitionList } from '../data/recognition';
import { uiStrings } from '../data/ui';

export function HomePage() {
  const { lang } = useLanguage();
  const featuredProjects = projectsList.filter((project) => project.featured);
  const topAward = recognitionList[0];

  return (
    <PageWrapper title={uiStrings.nav.home[lang]} description={profileData.summary[lang]}>
      {/* Editorial Hero */}
      <section className="border-b border-editorial-border pb-16 md:pb-24">
        <div className="grid items-center gap-10 lg:grid-cols-12">
          <div className={profileData.avatarSrc ? 'lg:col-span-8' : 'lg:col-span-12'}>
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.14em] text-editorial-accent">
              {uiStrings.home.eyebrow[lang]}
            </p>
            <h1 className="max-w-4xl font-display text-4xl font-semibold leading-[1.08] tracking-tight text-editorial-ink md:text-6xl">
              {profileData.heroHeadline[lang]}
            </h1>
            <p className="mt-6 max-w-3xl text-base leading-relaxed text-editorial-slate md:text-lg">
              {profileData.summary[lang]}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link
                to="/portfolio"
                className="inline-flex items-center gap-2 rounded-lg bg-editorial-ink px-5 py-3 text-sm font-medium text-white transition-colors hover:bg-editorial-accent"
              >
                {uiStrings.home.ctaPortfolio[lang]}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 rounded-lg border border-editorial-border bg-editorial-surface px-5 py-3 text-sm font-medium text-editorial-ink transition-colors hover:border-editorial-accent hover:text-editorial-accent"
              >
                {uiStrings.home.ctaContact[lang]}
              </Link>
              <a
                href={profileData.links.slides}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-2 py-2 text-sm font-medium text-editorial-accent hover:underline"
              >
                Google Slides <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          {profileData.avatarSrc && (
            <aside className="lg:col-span-4">
              <figure className="mx-auto max-w-xs overflow-hidden rounded-2xl border border-editorial-border bg-editorial-surface p-2.5 lg:ml-auto lg:max-w-none">
                <img
                  src={profileData.avatarSrc}
                  alt={profileData.name}
                  className="aspect-[4/5] w-full rounded-xl object-cover object-top"
                />
                <figcaption className="flex items-center justify-between gap-2 px-2 pb-1 pt-3 text-xs">
                  <span className="font-display font-semibold text-editorial-ink">
                    {profileData.name}
                  </span>
                  <span className="text-editorial-muted">@{profileData.handle}</span>
                </figcaption>
              </figure>
            </aside>
          )}
        </div>
      </section>

      {/* Featured Projects */}
      <section className="border-b border-editorial-border py-16 md:py-24">
        <div className="mb-10 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="mb-2 text-xs font-semibold uppercase tracking-[0.14em] text-editorial-accent">
              {uiStrings.home.featuredEyebrow[lang]}
            </p>
            <h2 className="font-display text-2xl font-semibold tracking-tight text-editorial-ink md:text-4xl">
              {uiStrings.home.featuredTitle[lang]}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-editorial-slate md:text-base">
              {uiStrings.home.featuredSubtitle[lang]}
            </p>
          </div>
          <Link
            to="/portfolio"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-editorial-accent hover:underline"
          >
            {uiStrings.home.viewAllProjects[lang]}
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {featuredProjects.map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </div>
      </section>

      {/* Four Disciplines */}
      <section className="border-b border-editorial-border py-16 md:py-24">
        <div className="mb-10 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="mb-2 text-xs font-semibold uppercase tracking-[0.14em] text-editorial-accent">
              {uiStrings.home.disciplinesEyebrow[lang]}
            </p>
            <h2 className="font-display text-2xl font-semibold tracking-tight text-editorial-ink md:text-4xl">
              {uiStrings.home.disciplinesTitle[lang]}
            </h2>
          </div>
          <Link
            to="/expertise"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-editorial-accent hover:underline"
          >
            {uiStrings.home.exploreExpertise[lang]}
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="grid gap-5 md:grid-cols-2">
          {expertisePillars.map((pillar) => (
            <div
              key={pillar.id}
              className="rounded-2xl border border-editorial-border bg-editorial-surface p-6"
            >
              <span className="text-xs font-semibold uppercase tracking-[0.14em] text-editorial-accent">
                {pillar.indexNumber}
              </span>
              <h3 className="mt-2 font-display text-xl font-semibold text-editorial-ink">
                {pillar.title[lang]}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-editorial-slate">
                {pillar.summary[lang]}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Recognition Highlight */}
      {topAward && (
        <section className="pt-16 md:pt-20">
          <div className="flex flex-col justify-between gap-6 rounded-2xl border border-editorial-border bg-editorial-surface p-8 md:flex-row md:items-center md:p-10">
            <div className="max-w-2xl">
              <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-editorial-accentTint px-3 py-1 text-xs font-semibold text-editorial-accent">
                <Award className="h-3.5 w-3.5" aria-hidden="true" />
                {uiStrings.home.recognitionEyebrow[lang]}
              </div>
              <h2 className="font-display text-2xl font-semibold text-editorial-ink">
                {topAward.title[lang]}
              </h2>
              <p className="mt-2 text-sm font-medium text-editorial-accent">
                {topAward.category[lang]} &bull; {topAward.organization}
              </p>
              <p className="mt-3 text-sm leading-relaxed text-editorial-slate">
                {topAward.description[lang]}
              </p>
            </div>
            <Link
              to="/recognition"
              className="inline-flex shrink-0 items-center gap-2 rounded-lg border border-editorial-border bg-editorial-bg px-5 py-3 text-sm font-medium text-editorial-ink transition-colors hover:border-editorial-accent hover:text-editorial-accent"
            >
              {uiStrings.nav.recognition[lang]}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </section>
      )}
    </PageWrapper>
  );
}
