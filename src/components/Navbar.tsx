import { useEffect, useState } from 'react';
import { siteConfig } from '../data/siteConfig';
import type { NavbarProps, PageRoute } from '../types/site';
import { PixelIcon } from './PixelIcons';
import { PixelLogo } from './PixelLogo';

const HEADER_HEIGHT_PX = 68;

export function Navbar({ currentRoute, currentAnchor, onNavigate }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [overDarkHero, setOverDarkHero] = useState(currentRoute === '/');

  useEffect(() => {
    setMobileMenuOpen(false);

    if (typeof window === 'undefined') {
      return;
    }

    const syncHeaderSurface = () => {
      setScrolled(window.scrollY > 14);
      const darkSurfaces = document.querySelectorAll<HTMLElement>(
        '[data-hero-surface], .lw-dark-band'
      );
      if (darkSurfaces.length === 0) {
        setOverDarkHero(false);
        return;
      }
      const probeY = HEADER_HEIGHT_PX / 2;
      let coveringDark = false;
      darkSurfaces.forEach((el) => {
        const rect = el.getBoundingClientRect();
        if (rect.top <= probeY && rect.bottom > probeY) {
          coveringDark = true;
        }
      });
      setOverDarkHero(coveringDark);
    };

    syncHeaderSurface();
    const rafId = window.requestAnimationFrame(syncHeaderSurface);
    window.addEventListener('scroll', syncHeaderSurface, { passive: true });
    window.addEventListener('resize', syncHeaderSurface, { passive: true });
    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', syncHeaderSurface);
      window.removeEventListener('resize', syncHeaderSurface);
    };
  }, [currentRoute]);

  const handleNavClick = (route: PageRoute, anchor?: string) => {
    setMobileMenuOpen(false);
    onNavigate(route, anchor);
  };

  const isDark = overDarkHero;
  const headerSurfaceClass = isDark
    ? scrolled || mobileMenuOpen
      ? 'lw-header-dark-scrolled'
      : 'lw-header-dark-top'
    : scrolled || mobileMenuOpen
    ? 'lw-header-light-scrolled'
    : 'lw-header-light-top';

  const navLinkBase = isDark
    ? 'text-[var(--lw-dark-ink-muted)] hover:text-[var(--lw-dark-ink)]'
    : 'text-[var(--lw-ink-muted)] hover:text-[var(--lw-ink)]';

  const navLinkActive = isDark
    ? 'font-semibold text-[var(--lw-dark-ink)]'
    : 'font-semibold text-[var(--lw-ink)]';

  const activeBarColor = isDark ? 'bg-[var(--lw-accent-bright)]' : 'bg-[var(--lw-accent)]';

  return (
    <header className={`lw-header fixed inset-x-0 top-0 z-40 ${headerSurfaceClass}`}>
      <div className="mx-auto flex h-full max-w-6xl items-center justify-between px-5 sm:px-8">
        <button
          type="button"
          onClick={() => handleNavClick('/')}
          className="flex cursor-pointer items-center gap-2.5 text-left transition-opacity duration-150 hover:opacity-85"
          aria-label="返回 Lacewing 首页"
        >
          <PixelLogo size={28} tone={isDark ? 'dark' : 'light'} />
          <span
            className={`lw-wordmark ${
              isDark ? 'text-[var(--lw-dark-ink)]' : 'text-[var(--lw-ink)]'
            }`}
          >
            {siteConfig.brandName}
          </span>
        </button>

        <nav className="hidden items-center gap-7 md:flex" aria-label="主导航">
          {siteConfig.navItems.map((item) => {
            const active =
              item.route === currentRoute &&
              (item.anchor ? item.anchor === currentAnchor : !currentAnchor);
            return (
              <button
                key={`${item.route}#${item.anchor || ''}`}
                type="button"
                onClick={() => handleNavClick(item.route, item.anchor)}
                className={`lw-sm relative cursor-pointer py-1.5 transition-colors duration-150 ${
                  active ? navLinkActive : navLinkBase
                }`}
              >
                {item.label}
                {active && (
                  <span
                    className={`absolute inset-x-0 -bottom-0.5 mx-auto h-[2px] w-4 rounded-full ${activeBarColor}`}
                    aria-hidden="true"
                  />
                )}
              </button>
            );
          })}
        </nav>

        <div className="hidden items-center md:flex">
          {currentRoute !== '/downloads' ? (
            <button
              type="button"
              onClick={() => handleNavClick('/downloads')}
              className={`lw-btn lw-btn-compact ${
                isDark ? 'lw-btn-bright' : 'lw-btn-primary'
              }`}
            >
              下载客户端
            </button>
          ) : (
            <button
              type="button"
              onClick={() => handleNavClick('/guide')}
              className="lw-sm cursor-pointer font-medium text-[var(--lw-accent)] transition-colors duration-150 hover:text-[var(--lw-ink)]"
            >
              阅读使用指南
            </button>
          )}
        </div>

        <button
          type="button"
          onClick={() => setMobileMenuOpen((prev) => !prev)}
          className={`inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-lg transition-colors duration-150 md:hidden ${
            isDark
              ? 'text-[var(--lw-dark-ink)] hover:bg-white/10'
              : 'text-[var(--lw-ink)] hover:bg-[var(--lw-surface-muted)]'
          }`}
          aria-expanded={mobileMenuOpen}
          aria-label={mobileMenuOpen ? '收起导航菜单' : '展开导航菜单'}
        >
          <PixelIcon name={mobileMenuOpen ? 'close' : 'menu'} size={20} />
        </button>
      </div>

      {mobileMenuOpen && (
        <div
          className={`px-5 py-5 md:hidden ${
            isDark
              ? 'lw-hairline-dark-t bg-[var(--lw-dark-bg)] text-[var(--lw-dark-ink)]'
              : 'lw-hairline-t bg-[var(--lw-surface)] text-[var(--lw-ink)]'
          }`}
        >
          <nav className="flex flex-col gap-1" aria-label="移动端导航">
            {siteConfig.navItems.map((item) => {
              const active =
                item.route === currentRoute &&
                (item.anchor ? item.anchor === currentAnchor : !currentAnchor);
              return (
                <button
                  key={`${item.route}#${item.anchor || ''}`}
                  type="button"
                  onClick={() => handleNavClick(item.route, item.anchor)}
                  className={`lw-body flex min-h-11 cursor-pointer items-center rounded-lg px-3 text-left transition-colors duration-150 ${
                    active
                      ? isDark
                        ? 'bg-[var(--lw-dark-surface-2)] font-semibold text-[var(--lw-dark-ink)]'
                        : 'bg-[var(--lw-surface-muted)] font-semibold text-[var(--lw-ink)]'
                      : isDark
                      ? 'text-[var(--lw-dark-ink-muted)] hover:bg-[var(--lw-dark-surface)]'
                      : 'text-[var(--lw-ink-muted)] hover:bg-[var(--lw-surface-muted)]'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          {currentRoute !== '/downloads' && (
            <div
              className={`mt-4 pt-4 ${isDark ? 'lw-hairline-dark-t' : 'lw-hairline-t'}`}
            >
              <button
                type="button"
                onClick={() => handleNavClick('/downloads')}
                className={`lw-btn w-full ${isDark ? 'lw-btn-bright' : 'lw-btn-primary'}`}
              >
                下载桌面客户端
              </button>
            </div>
          )}
        </div>
      )}
    </header>
  );
}
