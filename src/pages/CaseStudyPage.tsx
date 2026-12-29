import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowUpRight,
  BookOpen,
  ExternalLink,
  Github,
  MapPin,
  ListChecks,
} from 'lucide-react';
import { CaseStudySection } from '../components/CaseStudySection';
import { ProjectVisual } from '../components/ProjectVisual';
import { usePageMeta } from '../components/usePageMeta';
import {
  categoryLabel,
  featuredProjects,
  getProject,
  projects,
} from '../data/projects';
import { NotFound } from './NotFound';

function CaseStudyToc({ sections }: { sections: { title: string }[] }) {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const ids = sections.map((_, index) => `section-${index}`);

    const update = () => {
      const marker = 180;
      let current = 0;
      ids.forEach((id, index) => {
        const element = document.getElementById(id);
        if (element && element.getBoundingClientRect().top <= marker) {
          current = index;
        }
      });
      setActive(current);
    };

    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, [sections]);

  return (
    <nav className="mt-4 space-y-2" aria-label="Case study sections">
      {sections.map((section, index) => {
        const isActive = active === index;
        return (
          <a
            key={section.title}
            href={`#section-${index}`}
            aria-current={isActive ? 'true' : undefined}
            className={`block border-b pb-2 text-xs leading-5 transition-colors ${
              isActive
                ? 'border-moss/40 font-semibold text-ink'
                : 'border-line/70 text-muted hover:text-ink'
            }`}
          >
            <span className={`mr-2 text-[9px] ${isActive ? 'text-moss' : 'text-moss/60'}`}>
              {String(index + 1).padStart(2, '0')}
            </span>
            {section.title}
          </a>
        );
      })}
    </nav>
  );
}

export function CaseStudyPage() {
  const { slug } = useParams();
  const project = slug ? getProject(slug) : undefined;

  usePageMeta(
    project
      ? `${project.title} | Case study | June Wangari Kamau`
      : 'Project not found | June Wangari Kamau',
    project
      ? project.description
      : 'The requested project case study was not found.',
  );

  if (!project) return <NotFound />;

  const currentIndex = projects.findIndex((item) => item.slug === project.slug);
  const prevProject = projects[currentIndex - 1];
  const nextProject = projects[currentIndex + 1];
  const featured = featuredProjects.find((item) => item.slug !== project.slug);

  return (
    <div className="bg-ivory min-h-screen">
      <header className="bg-ink text-paper">
        <div className="container-page pt-28">
          <Link
            to="/#projects"
            className="inline-flex items-center gap-2 text-xs font-medium text-white/55 transition-colors hover:text-paper"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to projects
          </Link>

          <div className="mt-10 grid gap-8 lg:grid-cols-[1fr_auto] lg:items-start">
            <div className="max-w-4xl">
              <div className="flex flex-wrap gap-2">
                {project.categories.map((category) => (
                  <span
                    key={category}
                    className="rounded-full border border-white/15 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-[#9ac7b8]"
                  >
                    {categoryLabel(category)}
                  </span>
                ))}
                <span className="rounded-full bg-white/10 px-3 py-1 text-[10px] text-white/60">
                  {project.status}
                </span>
              </div>

              <h1 className="mt-6 max-w-4xl font-serif text-5xl leading-[0.98] tracking-[-0.045em] sm:text-6xl lg:text-[5rem]">
                {project.title}
              </h1>
              <p className="mt-6 max-w-3xl text-base leading-8 text-white/65 sm:text-lg">
                {project.description}
              </p>

              <div className="mt-8 flex flex-wrap gap-3">
                <a
                  href={project.repository}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-paper px-4 py-2.5 text-sm font-semibold text-ink transition-colors hover:bg-mist"
                >
                  <Github className="h-4 w-4" />
                  Repository
                </a>
                {project.liveUrl ? (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-white/20 px-4 py-2.5 text-sm font-semibold text-paper transition-colors hover:bg-white/5"
                  >
                    <ExternalLink className="h-4 w-4" />
                    Live demo
                  </a>
                ) : null}
                <Link
                  to="/projects"
                  className="inline-flex items-center gap-2 rounded-full border border-white/15 px-4 py-2.5 text-sm font-medium text-white/70 transition-colors hover:border-white/30 hover:text-paper"
                >
                  All projects
                </Link>
              </div>
            </div>

            <div className="hidden w-44 justify-self-end rounded-2xl border border-white/10 bg-white/[0.04] p-4 lg:block">
              <p className="text-[9px] uppercase tracking-[0.16em] text-white/70">Evidence</p>
              <p className="mt-3 font-serif text-3xl text-paper">{projects.length}</p>
              <p className="mt-1 text-[11px] leading-5 text-white/45">
                selected projects, tied to public repositories
              </p>
            </div>
          </div>

          {project.metrics ? (
            <dl className="mt-10 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/10 lg:grid-cols-4">
              {project.metrics.map((metric) => (
                <div key={metric.label} className="bg-ink p-5">
                  <dt className="text-[9px] uppercase tracking-[0.14em] text-white/70">
                    {metric.label}
                  </dt>
                  <dd className="mt-2 font-serif text-3xl text-paper">{metric.value}</dd>
                  <dd className="mt-1 text-[10px] leading-5 text-white/70">{metric.note}</dd>
                </div>
              ))}
            </dl>
          ) : null}

          <figure className="mt-6 overflow-hidden rounded-3xl border border-white/10 bg-white/5">
            <div className="aspect-[16/10]">
              <ProjectVisual project={project} variant={project.visual} />
            </div>
            <figcaption className="flex flex-col gap-1 border-t border-white/10 px-4 py-3 text-[10px] uppercase tracking-[0.14em] text-white/70 sm:flex-row sm:items-center sm:justify-between">
              <span>Project evidence</span>
              <span>{project.image ? 'Repository artifact / screenshot' : 'Repository-rendered diagram'}</span>
            </figcaption>
          </figure>
        </div>
      </header>

      <div className="container-page py-12">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_17rem]">
          <div className="min-w-0">
            <div className="rounded-3xl border border-line bg-paper p-6 sm:p-8">
              <div className="flex items-start gap-3">
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-moss/10 text-moss">
                  <ListChecks className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-moss">
                    Case study
                  </p>
                  <h2 className="mt-2 font-serif text-3xl leading-tight text-ink">
                    {project.featured
                      ? 'The problem, the evidence and the limits.'
                      : 'What the project does and how it was built.'}
                  </h2>
                </div>
              </div>
              <p className="mt-5 max-w-3xl text-sm leading-8 text-muted">
                {project.problem} {project.approach}
              </p>
              <div className="mt-6 flex flex-wrap gap-2">
                {project.technologies.map((tech) => (
                  <span key={tech} className="chip">
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-8">
              {project.caseStudy.map((section, index) => (
                <CaseStudySection key={section.title} section={section} index={index} />
              ))}
            </div>

            <div className="mt-8 rounded-3xl border border-line bg-paper p-6">
              <div className="flex items-start gap-3">
                <BookOpen className="mt-0.5 h-5 w-5 shrink-0 text-moss" />
                <div>
                  <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-moss">
                    Repository evidence
                  </p>
                  <p className="mt-2 text-sm leading-7 text-muted">
                    This case study is based on the public repository and its documented outputs.
                    Where a file, test or metric is not present in the public checkout, the case
                    study says that rather than guessing.
                  </p>
                </div>
              </div>
              <ul className="mt-4 flex flex-wrap gap-2">
                {project.evidence.map((item) => (
                  <li key={item} className="chip bg-ivory/70">
                    {item}
                  </li>
                ))}
              </ul>
              <div className="mt-6 flex flex-wrap gap-3">
                <a
                  href={project.repository}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-ink px-4 py-2.5 text-sm font-semibold text-paper"
                >
                  <Github className="h-4 w-4" />
                  Open source repository
                </a>
                <Link
                  to="/#contact"
                  className="inline-flex items-center gap-2 rounded-full border border-line px-4 py-2.5 text-sm font-semibold text-ink"
                >
                  Discuss a similar problem
                </Link>
              </div>
            </div>
          </div>

          <aside className="lg:sticky lg:top-24 lg:self-start">
            <div className="rounded-3xl border border-line bg-paper p-5">
              <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-moss">
                On this page
              </p>
              <CaseStudyToc sections={project.caseStudy} />
            </div>

            <div className="mt-4 rounded-3xl border border-line bg-paper p-5">
              <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-moss">
                Project facts
              </p>
              <dl className="mt-4 space-y-3 text-xs">
                <div>
                  <dt className="text-muted">Repository</dt>
                  <dd className="mt-1 font-medium text-ink">
                    <a
                      href={project.repository}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 hover:text-moss"
                    >
                      GitHub <ArrowUpRight className="h-3 w-3" />
                    </a>
                  </dd>
                </div>
                <div>
                  <dt className="text-muted">Deployment status</dt>
                  <dd className="mt-1 font-medium text-ink">{project.status}</dd>
                </div>
                <div>
                  <dt className="text-muted">Categories</dt>
                  <dd className="mt-1 font-medium text-ink">
                    {project.categories.map(categoryLabel).join(' · ')}
                  </dd>
                </div>
                <div>
                  <dt className="text-muted">Case study</dt>
                  <dd className="mt-1 font-medium text-ink">
                    {project.caseStudy.length} documented sections
                  </dd>
                </div>
              </dl>
            </div>

            {featured ? (
              <div className="mt-4 rounded-3xl border border-line bg-paper p-5">
                <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-moss">
                  Another featured project
                </p>
                <Link
                  to={`/projects/${featured.slug}`}
                  className="mt-3 block rounded-2xl transition-opacity hover:opacity-80"
                >
                  <p className="font-serif text-xl text-ink">{featured.title}</p>
                  <p className="mt-1 text-xs leading-5 text-muted">{featured.shortDescription}</p>
                </Link>
              </div>
            ) : null}

            <div className="mt-4 flex flex-col gap-2">
              {prevProject ? (
                <Link
                  to={`/projects/${prevProject.slug}`}
                  className="rounded-2xl border border-line bg-paper p-4 text-xs text-muted transition-colors hover:border-moss"
                >
                  Previous: {prevProject.title}
                </Link>
              ) : null}
              {nextProject ? (
                <Link
                  to={`/projects/${nextProject.slug}`}
                  className="rounded-2xl border border-line bg-paper p-4 text-xs text-muted transition-colors hover:border-moss"
                >
                  Next: {nextProject.title}
                </Link>
              ) : null}
            </div>

            <p className="flex items-center gap-1.5 px-1 text-[10px] leading-5 text-muted">
              <MapPin className="h-3 w-3" /> Built from public evidence · reviewed Dec 2026
            </p>
          </aside>
        </div>
      </div>
    </div>
  );
}
