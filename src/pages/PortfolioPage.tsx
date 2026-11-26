import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { PageWrapper } from '../components/layout/PageWrapper';
import { ProjectCard } from '../components/ui/ProjectCard';
import { SectionHeader } from '../components/ui/SectionHeader';
import { useLanguage } from '../context/LanguageContext';
import { projectsList } from '../data/projects';
import { uiStrings } from '../data/ui';
import { DisciplineCategory } from '../types/portfolio';

type FilterValue = 'all' | DisciplineCategory;

export function PortfolioPage() {
  const { lang } = useLanguage();
  const [searchParams, setSearchParams] = useSearchParams();
  const initialParam = searchParams.get('category');

  const isValidCategory = (val: string | null): val is DisciplineCategory =>
    val === 'ui-ux' || val === 'branding-print' || val === 'ecommerce-content' || val === 'noc-systems';

  const [filter, setFilter] = useState<FilterValue>(() =>
    isValidCategory(initialParam) ? initialParam : 'all'
  );

  useEffect(() => {
    if (isValidCategory(initialParam)) {
      setFilter(initialParam);
    } else if (!initialParam) {
      setFilter('all');
    }
  }, [initialParam]);

  const handleFilterChange = (next: FilterValue) => {
    setFilter(next);
    if (next === 'all') {
      setSearchParams({});
    } else {
      setSearchParams({ category: next });
    }
  };

  const filters: { value: FilterValue; label: string }[] = [
    { value: 'all', label: uiStrings.portfolio.filterAll[lang] },
    { value: 'ui-ux', label: uiStrings.portfolio.filterUiUx[lang] },
    { value: 'branding-print', label: uiStrings.portfolio.filterBranding[lang] },
    { value: 'ecommerce-content', label: uiStrings.portfolio.filterEcommerce[lang] },
    { value: 'noc-systems', label: uiStrings.portfolio.filterNoc[lang] },
  ];

  const filteredProjects =
    filter === 'all'
      ? projectsList
      : projectsList.filter((project) => project.category === filter);

  const subtitleMap = {
    id: 'Kumpulan proyek terverifikasi di bidang UI/UX, branding & cetak, operasional e-commerce, dan dukungan teknis sistem.',
    en: 'Verified body of work across UI/UX product design, branding & pre-press, e-commerce operations, and technical systems.',
    zh: '基于真实履历整理的 UI/UX 产品设计、品牌印刷、电商运营与网络运维系统项目集。',
  };

  return (
    <PageWrapper title={uiStrings.nav.portfolio[lang]} description={subtitleMap[lang]}>
      <SectionHeader
        eyebrow={uiStrings.nav.portfolio[lang]}
        title={uiStrings.home.featuredTitle[lang]}
        subtitle={subtitleMap[lang]}
      />

      <div
        className="mb-10 flex flex-wrap gap-2"
        role="tablist"
        aria-label={uiStrings.nav.portfolio[lang]}
      >
        {filters.map((item) => (
          <button
            key={item.value}
            type="button"
            role="tab"
            aria-selected={filter === item.value}
            onClick={() => handleFilterChange(item.value)}
            className={`rounded-full border px-4 py-2 text-xs font-semibold transition-colors ${
              filter === item.value
                ? 'border-editorial-accent bg-editorial-accent text-white'
                : 'border-editorial-border bg-editorial-surface text-editorial-slate hover:border-editorial-accent/50 hover:text-editorial-ink'
            }`}
          >
            {item.label}
          </button>
        ))}
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        {filteredProjects.map((project) => (
          <ProjectCard key={project.slug} project={project} />
        ))}
      </div>
    </PageWrapper>
  );
}
