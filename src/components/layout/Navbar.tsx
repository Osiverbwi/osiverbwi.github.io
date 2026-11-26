import { Menu, SlidersHorizontal, X } from 'lucide-react';
import { useState } from 'react';
import { NavLink } from 'react-router-dom';
import { useLanguage } from '../../context/LanguageContext';
import { languageLabels, uiStrings } from '../../data/ui';
import { Language } from '../../types/portfolio';

const navItems = [
  { to: '/', key: 'home' },
  { to: '/about', key: 'about' },
  { to: '/expertise', key: 'expertise' },
  { to: '/portfolio', key: 'portfolio' },
  { to: '/experience', key: 'experience' },
  { to: '/education', key: 'education' },
  { to: '/credentials', key: 'credentials' },
  { to: '/recognition', key: 'recognition' },
  { to: '/contact', key: 'contact' },
] as const;

const langs: Language[] = ['id', 'en', 'zh'];

export function Navbar() {
  const { lang, setLang } = useLanguage();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-editorial-border bg-editorial-bg/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-editorial items-center justify-between gap-4 px-6 md:px-10">
        <NavLink
          to="/"
          onClick={() => setMobileOpen(false)}
          className="font-display text-lg font-bold tracking-tight text-editorial-ink"
        >
          HALIMIK<span className="text-editorial-accent">.</span>
        </NavLink>

        <nav className="hidden items-center gap-5 lg:flex" aria-label="Primary Navigation">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              className={({ isActive }) =>
                `text-xs font-medium tracking-wide transition-colors ${
                  isActive
                    ? 'text-editorial-accent'
                    : 'text-editorial-slate hover:text-editorial-ink'
                }`
              }
            >
              {uiStrings.nav[item.key][lang]}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-2.5">
          {import.meta.env.DEV && (
            <NavLink
              to="/admin"
              onClick={() => setMobileOpen(false)}
              title="Studio Admin Lokal"
              className={({ isActive }) =>
                `hidden items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-[11px] font-semibold transition-colors sm:inline-flex ${
                  isActive
                    ? 'border-editorial-accent bg-editorial-accentTint text-editorial-accent'
                    : 'border-editorial-border bg-editorial-surface text-editorial-ink hover:border-editorial-accent'
                }`
              }
            >
              <SlidersHorizontal className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Studio</span>
            </NavLink>
          )}

          <div
            className="inline-flex items-center rounded-lg border border-editorial-border bg-editorial-surface p-0.5"
            role="group"
            aria-label="Language switcher"
          >
            {langs.map((code) => (
              <button
                key={code}
                type="button"
                onClick={() => setLang(code)}
                className={`rounded-md px-2.5 py-1 text-[11px] font-semibold transition-colors ${
                  lang === code
                    ? 'bg-editorial-accent text-white'
                    : 'text-editorial-slate hover:text-editorial-ink'
                }`}
              >
                {languageLabels[code]}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={uiStrings.nav.menuLabel[lang]}
            aria-expanded={mobileOpen}
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-editorial-border bg-editorial-surface text-editorial-ink lg:hidden"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <nav
          aria-label="Mobile Navigation"
          className="border-t border-editorial-border bg-editorial-surface px-6 py-4 lg:hidden"
        >
          <div className="grid grid-cols-2 gap-2">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                onClick={() => setMobileOpen(false)}
                className={({ isActive }) =>
                  `rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-editorial-accentTint text-editorial-accent'
                      : 'text-editorial-slate hover:bg-editorial-bg hover:text-editorial-ink'
                  }`
                }
              >
                {uiStrings.nav[item.key][lang]}
              </NavLink>
            ))}
            {import.meta.env.DEV && (
              <NavLink
                to="/admin"
                onClick={() => setMobileOpen(false)}
                className="col-span-2 inline-flex items-center justify-center gap-2 rounded-lg border border-editorial-accent/40 bg-editorial-accentTint px-3 py-2 text-sm font-semibold text-editorial-accent"
              >
                <SlidersHorizontal className="h-4 w-4" aria-hidden="true" />
                <span>Studio Admin Lokal</span>
              </NavLink>
            )}
          </div>
        </nav>
      )}
    </header>
  );
}
