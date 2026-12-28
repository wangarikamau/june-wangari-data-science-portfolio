import { Github, Linkedin, Mail } from 'lucide-react';
import { Link } from 'react-router-dom';

export function Footer() {
  return (
    <footer className="border-t border-line bg-paper">
      <div className="container-page py-10">
        <div className="flex flex-col gap-6 md:flex-row md:items-start md:justify-between">
          <div>
            <div className="flex items-center gap-3">
              <span className="grid h-9 w-9 place-items-center rounded-full bg-ink text-xs font-semibold text-paper">
                JW
              </span>
              <div>
                <p className="text-sm font-semibold text-ink">June Wangari Kamau</p>
                <p className="text-xs text-muted">Data scientist · Machine learning engineer</p>
              </div>
            </div>
            <p className="mt-4 max-w-sm text-sm leading-6 text-muted">
              Selected work in predictive modelling, data quality and ML deployment. Built to be
              read, tested and extended.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 md:min-w-[28rem]">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-ink">Work</p>
              <ul className="mt-3 space-y-2 text-sm text-muted">
                <li>
                  <a className="hover:text-ink" href="/#projects">
                    Projects
                  </a>
                </li>
                <li>
                  <a className="hover:text-ink" href="/#skills">
                    Skills
                  </a>
                </li>
                <li>
                  <Link className="hover:text-ink" to="/projects">
                    All projects
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-ink">Elsewhere</p>
              <ul className="mt-3 space-y-2 text-sm text-muted">
                <li>
                  <a
                    className="inline-flex items-center gap-2 hover:text-ink"
                    href="https://github.com/wangarikamau"
                    target="_blank"
                    rel="noreferrer"
                  >
                    <Github className="h-4 w-4" />
                    GitHub
                  </a>
                </li>
                <li>
                  <a
                    className="inline-flex items-center gap-2 hover:text-ink"
                    href="https://www.linkedin.com/in/junewangarikamau"
                    target="_blank"
                    rel="noreferrer"
                  >
                    <Linkedin className="h-4 w-4" />
                    LinkedIn
                  </a>
                </li>
                <li>
                  <a className="inline-flex items-center gap-2 hover:text-ink" href="mailto:kamauwangari67@gmail.com">
                    <Mail className="h-4 w-4" />
                    Email
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-ink">Note</p>
              <p className="mt-3 max-w-[14rem] text-sm leading-6 text-muted">
                Results are tied to repository evidence. Where a result is undocumented or a draft
                dashboard, the case study says so.
              </p>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-3 border-t border-line pt-6 text-xs text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 June Wangari Kamau. All rights reserved.</p>
          <p>Built with React, TypeScript, Vite and Tailwind CSS.</p>
        </div>
      </div>
    </footer>
  );
}
