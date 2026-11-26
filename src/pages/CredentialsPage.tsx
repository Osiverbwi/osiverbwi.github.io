import { ArrowUpRight, ShieldCheck } from 'lucide-react';
import { PageWrapper } from '../components/layout/PageWrapper';
import { SectionHeader } from '../components/ui/SectionHeader';
import { useLanguage } from '../context/LanguageContext';
import { credentialsList } from '../data/credentials';
import { uiStrings } from '../data/ui';

export function CredentialsPage() {
  const { lang } = useLanguage();

  const subtitleMap = {
    id: 'Daftar lisensi dan sertifikasi resmi beserta nomor kredensial yang tercatat pada CV.',
    en: 'Official training licenses and verified certificates recorded in the source CV.',
    zh: '来自个人简历核实记录的官方培训认证及证书编号信息。',
  };

  return (
    <PageWrapper title={uiStrings.nav.credentials[lang]} description={subtitleMap[lang]}>
      <SectionHeader
        eyebrow={uiStrings.nav.credentials[lang]}
        title={uiStrings.nav.credentials[lang]}
        subtitle={subtitleMap[lang]}
      />

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {credentialsList.map((cert) => (
          <article
            key={cert.id}
            className="flex flex-col justify-between rounded-2xl border border-editorial-border bg-editorial-surface p-7"
          >
            <div>
              <div className="mb-4 flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-editorial-accentTint px-3 py-1 text-xs font-semibold text-editorial-accent">
                  <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
                  {cert.date[lang]}
                </span>
              </div>

              <h2 className="font-display text-xl font-semibold text-editorial-ink">
                {cert.title}
              </h2>

              <dl className="mt-5 space-y-3 border-t border-editorial-border pt-4 text-sm">
                <div>
                  <dt className="text-[11px] font-semibold uppercase tracking-[0.08em] text-editorial-muted">
                    {uiStrings.credentials.issuerLabel[lang]}
                  </dt>
                  <dd className="mt-0.5 text-editorial-ink">{cert.issuer}</dd>
                </div>
                <div>
                  <dt className="text-[11px] font-semibold uppercase tracking-[0.08em] text-editorial-muted">
                    {uiStrings.credentials.idLabel[lang]}
                  </dt>
                  <dd className="mt-0.5 break-all font-mono text-xs text-editorial-ink">
                    {cert.credentialId}
                  </dd>
                </div>
                <div>
                  <dt className="text-[11px] font-semibold uppercase tracking-[0.08em] text-editorial-muted">
                    {uiStrings.credentials.recipientLabel[lang]}
                  </dt>
                  <dd className="mt-0.5 text-editorial-slate">{cert.recipient}</dd>
                </div>
                {cert.validUntil && (
                  <p className="text-xs font-medium text-editorial-accent">{cert.validUntil[lang]}</p>
                )}
                <div>
                  <dt className="text-[11px] font-semibold uppercase tracking-[0.08em] text-editorial-muted">
                    {uiStrings.credentials.competenciesLabel[lang]}
                  </dt>
                  <dd className="mt-0.5 leading-relaxed text-editorial-slate">
                    {cert.competencies[lang]}
                  </dd>
                </div>
              </dl>
            </div>

            <div className="mt-6 border-t border-editorial-border pt-4">
              {cert.verificationUrl ? (
                <a
                  href={cert.verificationUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.08em] text-editorial-accent hover:underline"
                >
                  PDF <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              ) : (
                <p className="text-xs text-editorial-muted">
                  {uiStrings.credentials.verifyPending[lang]}
                </p>
              )}
            </div>
          </article>
        ))}
      </div>
    </PageWrapper>
  );
}
