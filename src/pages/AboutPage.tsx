import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { PageWrapper } from '../components/layout/PageWrapper';
import { SectionHeader } from '../components/ui/SectionHeader';
import { useLanguage } from '../context/LanguageContext';
import { profileData } from '../data/profile';
import { uiStrings } from '../data/ui';

export function AboutPage() {
  const { lang } = useLanguage();

  const subtitleMap = {
    id: 'Profil multidisiplin yang memadukan ketelitian desain visual, struktur UI/UX, dan pemahaman operasional lapangan.',
    en: 'A multidisciplinary profile combining visual craft, structured UI/UX systems, and frontline operational literacy.',
    zh: '兼顾视觉设计精度、UI/UX 结构化思维与一线运营实战的复合型履历。',
  };

  const labelMap = {
    location: { id: 'Domisili', en: 'Location', zh: '所在地' },
    role: { id: 'Fokus Utama', en: 'Positioning', zh: '职业定位' },
    handle: { id: 'Identitas Kreatif', en: 'Creative Handle', zh: '创作标识' },
    next: { id: 'Jelajahi Pengalaman Kerja', en: 'Explore Work Experience', zh: '查看工作经历' },
  };

  return (
    <PageWrapper title={uiStrings.nav.about[lang]} description={profileData.summary[lang]}>
      <SectionHeader
        eyebrow={uiStrings.nav.about[lang]}
        title={profileData.name}
        subtitle={subtitleMap[lang]}
      />

      <div className="grid gap-10 lg:grid-cols-12">
        <div className="space-y-6 lg:col-span-8">
          <div className="rounded-2xl border border-editorial-border bg-editorial-surface p-7 md:p-9">
            <p className="text-base leading-relaxed text-editorial-ink md:text-lg">
              {profileData.summary[lang]}
            </p>
            <div className="mt-6 space-y-4 border-t border-editorial-border pt-6 text-sm leading-relaxed text-editorial-slate md:text-base">
              {profileData.aboutNarrative[lang].map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>
          </div>
        </div>

        <aside className="space-y-4 lg:col-span-4">
          {profileData.avatarSrc && (
            <div className="overflow-hidden rounded-2xl border border-editorial-border bg-editorial-surface">
              <img
                src={profileData.avatarSrc}
                alt={profileData.name}
                className="aspect-[4/5] w-full object-cover object-top"
              />
            </div>
          )}

          <div className="rounded-2xl border border-editorial-border bg-editorial-surface p-6">
            <dl className="space-y-5 text-sm">
              <div>
                <dt className="text-xs font-semibold uppercase tracking-[0.1em] text-editorial-muted">
                  {labelMap.location[lang]}
                </dt>
                <dd className="mt-1 font-medium text-editorial-ink">{profileData.location[lang]}</dd>
              </div>
              <div className="border-t border-editorial-border pt-4">
                <dt className="text-xs font-semibold uppercase tracking-[0.1em] text-editorial-muted">
                  {labelMap.handle[lang]}
                </dt>
                <dd className="mt-1 font-medium text-editorial-ink">@{profileData.handle}</dd>
              </div>
              <div className="border-t border-editorial-border pt-4">
                <dt className="text-xs font-semibold uppercase tracking-[0.1em] text-editorial-muted">
                  {labelMap.role[lang]}
                </dt>
                <dd className="mt-1 leading-relaxed text-editorial-slate">
                  {profileData.positioning[lang]}
                </dd>
              </div>
            </dl>

            <div className="mt-6 border-t border-editorial-border pt-5">
              <Link
                to="/experience"
                className="inline-flex items-center gap-2 text-sm font-semibold text-editorial-accent hover:underline"
              >
                {labelMap.next[lang]}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </aside>
      </div>
    </PageWrapper>
  );
}
