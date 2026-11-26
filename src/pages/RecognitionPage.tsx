import { Award } from 'lucide-react';
import { PageWrapper } from '../components/layout/PageWrapper';
import { SectionHeader } from '../components/ui/SectionHeader';
import { useLanguage } from '../context/LanguageContext';
import { recognitionList } from '../data/recognition';
import { uiStrings } from '../data/ui';

export function RecognitionPage() {
  const { lang } = useLanguage();

  const subtitleMap = {
    id: 'Penghargaan kinerja tahunan dan pencapaian standardisasi operasional yang tercatat di CV.',
    en: 'Annual performance recognition and operational standardization milestones documented in the CV.',
    zh: '履历中记录的年度绩效荣誉奖项及重要运维与服务标准化里程碑。',
  };

  return (
    <PageWrapper title={uiStrings.nav.recognition[lang]} description={subtitleMap[lang]}>
      <SectionHeader
        eyebrow={uiStrings.nav.recognition[lang]}
        title={uiStrings.home.recognitionEyebrow[lang]}
        subtitle={subtitleMap[lang]}
      />

      <div className="space-y-6">
        {recognitionList.map((item) => (
          <article
            key={item.id}
            className="rounded-2xl border border-editorial-border bg-editorial-surface p-7 md:p-8"
          >
            <div className="mb-3 flex flex-wrap items-center gap-3">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-editorial-accentTint px-3 py-1 text-xs font-semibold text-editorial-accent">
                <Award className="h-3.5 w-3.5" aria-hidden="true" />
                {item.year}
              </span>
              <span className="text-xs font-semibold uppercase tracking-[0.08em] text-editorial-muted">
                {item.category[lang]}
              </span>
            </div>

            <h2 className="font-display text-xl font-semibold text-editorial-ink md:text-2xl">
              {item.title[lang]}
            </h2>
            <p className="mt-1 text-sm font-medium text-editorial-slate">{item.organization}</p>
            <p className="mt-4 text-sm leading-relaxed text-editorial-slate md:text-base">
              {item.description[lang]}
            </p>
          </article>
        ))}
      </div>
    </PageWrapper>
  );
}
