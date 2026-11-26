import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { PageWrapper } from '../components/layout/PageWrapper';
import { SectionHeader } from '../components/ui/SectionHeader';
import { useLanguage } from '../context/LanguageContext';
import { expertisePillars } from '../data/expertise';
import { uiStrings } from '../data/ui';

export function ExpertisePage() {
  const { lang } = useLanguage();

  const subtitleMap = {
    id: 'Empat pilar kompetensi yang dibangun selama lebih dari 4 tahun pengalaman di industri kreatif, e-commerce, dan ISP.',
    en: 'Four complementary disciplines built across 4+ years in creative design, e-commerce, and ISP operations.',
    zh: '在创意设计、电商运营与宽带网络运维行业 4 年以上积累形成的四大核心能力支柱。',
  };

  const viewProjectsLabel = {
    id: 'Lihat Proyek Terkait',
    en: 'View Related Projects',
    zh: '查看相关项目',
  };

  return (
    <PageWrapper title={uiStrings.nav.expertise[lang]} description={subtitleMap[lang]}>
      <SectionHeader
        eyebrow={uiStrings.nav.expertise[lang]}
        title={uiStrings.home.disciplinesTitle[lang]}
        subtitle={subtitleMap[lang]}
      />

      <div className="grid gap-8 md:grid-cols-2">
        {expertisePillars.map((pillar) => (
          <section
            key={pillar.id}
            className="flex flex-col justify-between rounded-2xl border border-editorial-border bg-editorial-surface p-7"
          >
            <div>
              <div className="mb-3 flex items-center justify-between">
                <span className="text-xs font-semibold uppercase tracking-[0.14em] text-editorial-accent">
                  {pillar.indexNumber}
                </span>
              </div>
              <h2 className="font-display text-2xl font-semibold text-editorial-ink">
                {pillar.title[lang]}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-editorial-slate">
                {pillar.summary[lang]}
              </p>

              <ul className="mt-6 space-y-2.5 border-t border-editorial-border pt-5 text-sm text-editorial-ink">
                {pillar.capabilities[lang].map((cap, idx) => (
                  <li key={idx} className="flex gap-2.5">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-editorial-accent" />
                    <span>{cap}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6 border-t border-editorial-border pt-5">
              <div className="mb-4 flex flex-wrap gap-1.5">
                {pillar.tools.map((tool) => (
                  <span
                    key={tool}
                    className="rounded-md border border-editorial-border bg-editorial-bg px-2.5 py-1 text-xs font-medium text-editorial-slate"
                  >
                    {tool}
                  </span>
                ))}
              </div>
              <Link
                to={`/portfolio?category=${pillar.id}`}
                className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.08em] text-editorial-accent hover:underline"
              >
                {viewProjectsLabel[lang]}
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>
          </section>
        ))}
      </div>
    </PageWrapper>
  );
}
