import { ArrowUpRight, Lock, Mail } from 'lucide-react';
import { PageWrapper } from '../components/layout/PageWrapper';
import { CopyEmailButton } from '../components/ui/CopyEmailButton';
import { SectionHeader } from '../components/ui/SectionHeader';
import { useLanguage } from '../context/LanguageContext';
import { profileData } from '../data/profile';
import { uiStrings } from '../data/ui';

export function ContactPage() {
  const { lang } = useLanguage();

  const subtitleMap = {
    id: 'Saluran kontak profesional dan tautan arsip karya yang terbuka untuk kolaborasi atau peluang kerja.',
    en: 'Verified professional contact channels and portfolio archives open for collaboration and hiring inquiries.',
    zh: '公开的专业联系渠道与作品集档案入口，欢迎合作咨询或职位沟通。',
  };

  const channels = [
    { label: 'LinkedIn', value: 'linkedin.com/in/halimik', href: profileData.links.linkedin },
    { label: 'Dribbble', value: 'dribbble.com/osiverbwi', href: profileData.links.dribbble },
    { label: 'Google Slides', value: 'Portofolio Presentasi Online', href: profileData.links.slides },
    { label: 'Google Drive', value: 'Repositori Hasil Desain', href: profileData.links.drive },
  ];

  return (
    <PageWrapper title={uiStrings.nav.contact[lang]} description={subtitleMap[lang]}>
      <SectionHeader
        eyebrow={uiStrings.nav.contact[lang]}
        title={uiStrings.home.ctaContact[lang]}
        subtitle={subtitleMap[lang]}
      />

      <div className="grid gap-8 lg:grid-cols-12">
        <div className="rounded-2xl border border-editorial-border bg-editorial-surface p-7 md:p-9 lg:col-span-7">
          <p className="text-xs font-semibold uppercase tracking-[0.12em] text-editorial-accent">
            Email
          </p>
          <p className="mt-2 font-display text-2xl font-semibold text-editorial-ink md:text-3xl">
            {profileData.links.email}
          </p>

          <div className="mt-6 flex flex-wrap gap-3">
            <a
              href={`mailto:${profileData.links.email}`}
              className="inline-flex items-center gap-2 rounded-lg bg-editorial-ink px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-editorial-accent"
            >
              <Mail className="h-4 w-4" aria-hidden="true" />
              {uiStrings.contact.sendEmail[lang]}
            </a>
            <CopyEmailButton email={profileData.links.email} />
          </div>

          <div className="mt-8 flex items-start gap-3 rounded-xl border border-editorial-border bg-editorial-bg p-4 text-xs leading-relaxed text-editorial-slate">
            <Lock className="mt-0.5 h-4 w-4 shrink-0 text-editorial-muted" aria-hidden="true" />
            <p>{uiStrings.contact.privacyNote[lang]}</p>
          </div>
        </div>

        <div className="space-y-3 lg:col-span-5">
          {channels.map((ch) => (
            <a
              key={ch.label}
              href={ch.href}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between rounded-2xl border border-editorial-border bg-editorial-surface p-5 transition-colors hover:border-editorial-accent"
            >
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.1em] text-editorial-muted">
                  {ch.label}
                </p>
                <p className="mt-1 text-sm font-medium text-editorial-ink">{ch.value}</p>
              </div>
              <ArrowUpRight className="h-4 w-4 text-editorial-accent" aria-hidden="true" />
            </a>
          ))}
        </div>
      </div>
    </PageWrapper>
  );
}
