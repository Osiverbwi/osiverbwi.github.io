import { PageWrapper } from '../components/layout/PageWrapper';
import { SectionHeader } from '../components/ui/SectionHeader';
import { useLanguage } from '../context/LanguageContext';
import { experienceList } from '../data/experience';
import { uiStrings } from '../data/ui';

export function ExperiencePage() {
  const { lang } = useLanguage();

  const subtitleMap = {
    id: 'Rekam jejak kerja profesional di bidang kreatif, UI/UX, operasional e-commerce, NOC, dan layanan pelanggan.',
    en: 'Verified work history across creative design, UI/UX, e-commerce operations, NOC network support, and customer service.',
    zh: '涵盖创意设计、UI/UX、电商运营、网络运维 (NOC) 与客户支持的真实工作经历。',
  };

  return (
    <PageWrapper title={uiStrings.nav.experience[lang]} description={subtitleMap[lang]}>
      <SectionHeader
        eyebrow={uiStrings.nav.experience[lang]}
        title={uiStrings.nav.experience[lang]}
        subtitle={subtitleMap[lang]}
      />

      <div className="space-y-8">
        {experienceList.map((exp) => (
          <article
            key={exp.id}
            className="rounded-2xl border border-editorial-border bg-editorial-surface p-7 md:p-9"
          >
            <div className="flex flex-col justify-between gap-3 border-b border-editorial-border pb-6 md:flex-row md:items-start">
              <div>
                <h2 className="font-display text-xl font-semibold text-editorial-ink md:text-2xl">
                  {exp.organization}
                </h2>
                <p className="mt-1 text-sm font-medium text-editorial-accent">{exp.role[lang]}</p>
              </div>
              <span className="inline-block w-fit rounded-full border border-editorial-border bg-editorial-bg px-3.5 py-1 text-xs font-medium tabular-nums text-editorial-slate">
                {exp.period[lang]}
              </span>
            </div>

            <div className="mt-6 space-y-6">
              {exp.groups.map((group, gIdx) => (
                <div key={gIdx}>
                  <h3 className="text-sm font-semibold uppercase tracking-[0.08em] text-editorial-ink">
                    {group.heading[lang]}
                  </h3>
                  <ul className="mt-3 space-y-2.5 text-sm leading-relaxed text-editorial-slate md:text-base">
                    {group.bullets[lang].map((bullet, bIdx) => (
                      <li key={bIdx} className="flex gap-3">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-editorial-accent" />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </article>
        ))}
      </div>
    </PageWrapper>
  );
}
