import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Github, Menu, X } from 'lucide-react';

const links = [
  { label: 'About', href: '/#about' },
  { label: 'Skills', href: '/#skills' },
  { label: 'Projects', href: '/#projects' },
  { label: 'Certifications', href: '/#certifications' },
  { label: 'Contact', href: '/#contact' },
];

export function Navbar() {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  const projectsActive = pathname.startsWith('/projects');

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-ink/85 backdrop-blur-xl">
      <div className="container-page">
        <div className="flex h-16 items-center justify-between gap-4">
          <Link to="/" className="group flex items-center gap-3" aria-label="June Wangari Kamau home">
            <span className="grid h-9 w-9 place-items-center rounded-full bg-paper text-sm font-semibold text-ink">
              JW
            </span>
            <span className="leading-tight">
              <span className="block text-sm font-semibold text-paper">June Wangari Kamau</span>
              <span className="block text-[11px] text-white/55">Data scientist · ML engineer</span>
            </span>
          </Link>

          <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary navigation">
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                aria-current={link.label === 'Projects' && projectsActive ? 'page' : undefined}
                className={`rounded-full px-3 py-2 text-sm transition-colors hover:bg-white/5 hover:text-paper ${
                  link.label === 'Projects' && projectsActive
                    ? 'bg-white/10 text-paper'
                    : 'text-white/70'
                }`}
              >
                {link.label}
              </a>
            ))}
            <a
              href="https://github.com/wangarikamau"
              target="_blank"
              rel="noreferrer"
              className="ml-2 inline-flex items-center gap-2 rounded-full border border-white/15 px-3 py-2 text-sm text-white/80 transition-colors hover:border-white/30 hover:text-paper"
            >
              <Github className="h-4 w-4" />
              GitHub
            </a>
          </nav>

          <div className="flex items-center gap-2 lg:hidden">
            <a
              href="https://github.com/wangarikamau"
              target="_blank"
              rel="noreferrer"
              className="grid h-10 w-10 place-items-center rounded-full border border-white/15 text-white/80"
              aria-label="Open GitHub"
            >
              <Github className="h-5 w-5" />
            </a>
            <button
              type="button"
              onClick={() => setOpen((value) => !value)}
              className="grid h-10 w-10 place-items-center rounded-full border border-white/15 text-white"
              aria-expanded={open}
              aria-controls="mobile-navigation"
              aria-label={open ? 'Close navigation' : 'Open navigation'}
            >
              {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </div>

      {open ? (
        <div id="mobile-navigation" className="border-t border-white/10 bg-ink lg:hidden">
          <nav className="container-page py-4" aria-label="Mobile navigation">
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="block border-b border-white/10 py-3 text-sm text-white/75 last:border-0"
              >
                {link.label}
              </a>
            ))}
            <a
              href="https://github.com/wangarikamau"
              target="_blank"
              rel="noreferrer"
              className="pt-3 text-sm text-white/75"
            >
              GitHub
            </a>
          </nav>
        </div>
      ) : null}
    </header>
  );
}
