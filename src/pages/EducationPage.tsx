import { PageWrapper } from '../components/layout/PageWrapper';
import { SectionHeader } from '../components/ui/SectionHeader';
import { useLanguage } from '../context/LanguageContext';
import { educationList } from '../data/education';
import { uiStrings } from '../data/ui';

export function EducationPage() {
  const { lang } = useLanguage();

  const subtitleMap = {
    id: 'Latar belakang pendidikan kejuruan desain grafis dan pendidikan menengah atas.',
    en: 'Vocational training in graphic design and upper secondary academic foundation.',
    zh: '平面设计职业培训与高中阶段学历背景。',
  };

  return (
    <PageWrapper title={uiStrings.nav.education[lang]} description={subtitleMap[lang]}>
      <SectionHeader
        eyebrow={uiStrings.nav.education[lang]}
        title={uiStrings.nav.education[lang]}
        subtitle={subtitleMap[lang]}
      />

      <div className="grid gap-6 md:grid-cols-2">
        {educationList.map((edu) => (
          <article
            key={edu.id}
            className="rounded-2xl border border-editorial-border bg-editorial-surface p-7"
          >
            <span className="inline-block rounded-full border border-editorial-border bg-editorial-bg px-3 py-1 text-xs font-semibold tabular-nums text-editorial-accent">
              {edu.period}
            </span>
            <h2 className="mt-4 font-display text-xl font-semibold text-editorial-ink">
              {edu.program[lang]}
            </h2>
            <p className="mt-1 text-sm font-medium text-editorial-slate">{edu.institution}</p>
            <p className="mt-4 border-t border-editorial-border pt-4 text-sm leading-relaxed text-editorial-slate">
              {edu.notes[lang]}
            </p>
          </article>
        ))}
      </div>
    </PageWrapper>
  );
}
