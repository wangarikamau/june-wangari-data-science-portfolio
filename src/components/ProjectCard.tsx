import { ArrowUpRight, ArrowRight, Github, Play } from 'lucide-react';
import { Link } from 'react-router-dom';
import { categoryLabel, type Project } from '../data/projects';
import { ProjectVisual } from './ProjectVisual';

export function ProjectCard({
  project,
  compact = false,
}: {
  project: Project;
  compact?: boolean;
}) {
  const primaryCategory = project.categories[0];
  const hasImage = Boolean(project.image);

  return (
    <article
      className={`card group overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:border-moss/50 hover:shadow-lift focus-within:border-moss/50 motion-reduce:hover:transform-none ${
        compact ? 'md:col-span-2' : ''
      }`}
    >
      <Link
        to={`/projects/${project.slug}`}
        className="block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-moss focus-visible:ring-offset-2 focus-visible:ring-offset-paper"
        aria-label={`Read the ${project.title} case study`}
      >
        <div className="relative aspect-[16/10] overflow-hidden bg-ink">
          <div className="h-full w-full transition-transform duration-700 group-hover:scale-[1.035] motion-reduce:transform-none">
            <ProjectVisual project={project} variant={project.visual} />
          </div>
          <div className="absolute inset-0 bg-gradient-to-t from-ink/45 via-transparent to-transparent" />
          <div className="absolute left-4 top-4 flex flex-wrap gap-2">
            <span className="rounded-full bg-ivory/95 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-ink">
              {categoryLabel(primaryCategory)}
            </span>
            {project.categories.length > 1 ? (
              <span className="rounded-full border border-white/25 bg-ink/45 px-3 py-1 text-[10px] font-medium text-white/85 backdrop-blur">
                {categoryLabel(project.categories[1])}
              </span>
            ) : null}
          </div>
          <span className="absolute bottom-4 right-4 grid h-9 w-9 place-items-center rounded-full bg-paper text-ink transition-all duration-300 group-hover:rotate-45 group-hover:bg-moss group-hover:text-paper">
            <ArrowUpRight className="h-4 w-4" />
          </span>
          <span className="absolute bottom-4 left-4 rounded-full bg-ink/55 px-3 py-1 text-[10px] font-medium text-white/90 backdrop-blur">
            {project.status}
          </span>
        </div>

        <div className={compact ? 'p-5 sm:p-6' : 'p-6 sm:p-7'}>
          <div className="flex items-start justify-between gap-4">
            <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-moss">
              {project.categories.map(categoryLabel).join(' · ')}
            </p>
            {hasImage ? null : (
              <span className="shrink-0 rounded-full border border-line px-2.5 py-1 text-[9px] uppercase tracking-wider text-muted">
                Repository evidence
              </span>
            )}
          </div>

          <h3
            className={`mt-3 font-serif text-2xl leading-tight tracking-[-0.02em] text-ink ${
              compact ? 'text-xl' : 'sm:text-3xl'
            }`}
          >
            {project.title}
          </h3>
          <p
            className={`mt-2 text-sm leading-6 text-muted ${
              compact ? 'line-clamp-3' : ''
            }`}
          >
            {project.shortDescription}
          </p>

          {project.metrics && !compact ? (
            <dl className="mt-5 grid grid-cols-2 gap-2 border-y border-line py-4">
              {project.metrics.slice(0, 2).map((metric) => (
                <div key={metric.label}>
                  <dt className="text-[9px] uppercase tracking-[0.14em] text-muted">
                    {metric.label}
                  </dt>
                  <dd className="mt-1 font-serif text-2xl text-ink">{metric.value}</dd>
                </div>
              ))}
            </dl>
          ) : null}

          <div className="mt-4 flex flex-wrap gap-1.5">
            {project.technologies.slice(0, compact ? 4 : 6).map((tech) => (
              <span key={tech} className="chip">
                {tech}
              </span>
            ))}
            {project.technologies.length > (compact ? 4 : 6) ? (
              <span className="chip">+{project.technologies.length - (compact ? 4 : 6)} more</span>
            ) : null}
          </div>
        </div>
      </Link>

      <div className="flex flex-wrap items-center gap-4 px-6 pb-5 sm:px-7">
        <Link
          to={`/projects/${project.slug}`}
          className="link-arrow group/btn focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-moss focus-visible:ring-offset-2 focus-visible:ring-offset-paper"
        >
          Case study
          <ArrowRight className="h-4 w-4 transition-transform group-hover/btn:translate-x-1" />
        </Link>
        <a
          href={project.repository}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-muted transition-colors hover:text-ink"
        >
          <Github className="h-4 w-4" />
          Repository
        </a>
        {project.liveUrl ? (
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-moss"
          >
            <Play className="h-4 w-4" />
            Live demo
          </a>
        ) : null}
      </div>
    </article>
  );
}
