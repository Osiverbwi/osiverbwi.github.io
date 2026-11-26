import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../../context/LanguageContext';
import { profileData } from '../../data/profile';
import { uiStrings } from '../../data/ui';

export function Footer() {
  const { lang } = useLanguage();
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-editorial-border bg-editorial-surface/60">
      <div className="mx-auto max-w-editorial px-6 py-12 md:px-10">
        <div className="grid gap-10 md:grid-cols-3">
          <div>
            <p className="font-display text-lg font-bold tracking-tight text-editorial-ink">
              HALIMIK<span className="text-editorial-accent">.</span>
            </p>
            <p className="mt-2 text-sm leading-relaxed text-editorial-slate">
              {profileData.positioning[lang]}
            </p>
            <p className="mt-3 text-xs text-editorial-muted">{profileData.location[lang]}</p>
          </div>

          <div>
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.12em] text-editorial-muted">
              {uiStrings.footer.quickLinks[lang]}
            </p>
            <div className="grid grid-cols-2 gap-x-4 gap-y-2 text-sm text-editorial-slate">
              <Link to="/" className="hover:text-editorial-accent">{uiStrings.nav.home[lang]}</Link>
              <Link to="/about" className="hover:text-editorial-accent">{uiStrings.nav.about[lang]}</Link>
              <Link to="/expertise" className="hover:text-editorial-accent">{uiStrings.nav.expertise[lang]}</Link>
              <Link to="/portfolio" className="hover:text-editorial-accent">{uiStrings.nav.portfolio[lang]}</Link>
              <Link to="/experience" className="hover:text-editorial-accent">{uiStrings.nav.experience[lang]}</Link>
              <Link to="/education" className="hover:text-editorial-accent">{uiStrings.nav.education[lang]}</Link>
              <Link to="/credentials" className="hover:text-editorial-accent">{uiStrings.nav.credentials[lang]}</Link>
              <Link to="/recognition" className="hover:text-editorial-accent">{uiStrings.nav.recognition[lang]}</Link>
              <Link to="/contact" className="hover:text-editorial-accent">{uiStrings.nav.contact[lang]}</Link>
            </div>
          </div>

          <div>
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.12em] text-editorial-muted">
              {uiStrings.footer.externalLinks[lang]}
            </p>
            <div className="flex flex-col gap-2 text-sm text-editorial-slate">
              <a
                href={`mailto:${profileData.links.email}`}
                className="inline-flex items-center gap-1 hover:text-editorial-accent"
              >
                {profileData.links.email}
              </a>
              <a
                href={profileData.links.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 hover:text-editorial-accent"
              >
                LinkedIn <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
              <a
                href={profileData.links.dribbble}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 hover:text-editorial-accent"
              >
                Dribbble <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
              <a
                href={profileData.links.slides}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 hover:text-editorial-accent"
              >
                Google Slides <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
              <a
                href={profileData.links.drive}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 hover:text-editorial-accent"
              >
                Google Drive <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col justify-between gap-3 border-t border-editorial-border pt-6 text-xs text-editorial-muted sm:flex-row sm:items-center">
          <p>&copy; {year} HALIMIK ({profileData.handle}).</p>
          <p>{uiStrings.footer.builtWith[lang]}</p>
        </div>
      </div>
    </footer>
  );
}
