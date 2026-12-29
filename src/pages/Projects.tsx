import { useMemo, useState } from 'react';
import { ArrowUpRight, RotateCcw } from 'lucide-react';
import { ProjectCard } from '../components/ProjectCard';
import { Reveal } from '../components/Reveal';
import { usePageMeta } from '../components/usePageMeta';
import {
  categories,
  categoryLabel,
  projects,
  type CategoryId,
  type Project,
} from '../data/projects';

export function Projects() {
  usePageMeta(
    'All projects | June Wangari Kamau',
    'Browse selected data science, machine learning, analytics and data engineering projects by category.',
  );

  const [active, setActive] = useState<CategoryId | 'all'>('all');

  const filtered = useMemo(() => {
    if (active === 'all') return projects;
    return projects.filter((project) => project.categories.includes(active));
  }, [active]);

  const counts = useMemo(() => {
    const map: Record<string, number> = { all: projects.length };
    for (const project of projects) {
      for (const category of project.categories) {
        map[category] = (map[category] ?? 0) + 1;
      }
    }
    return map;
  }, []);

  return (
    <div className="bg-ivory min-h-screen">
      <header className="border-b border-line bg-paper">
        <div className="container-page py-14 lg:py-20">
          <p className="eyebrow">Project index</p>
          <h1 className="mt-5 max-w-4xl font-serif text-5xl leading-[1] tracking-[-0.045em] text-ink sm:text-6xl lg:text-7xl">
            Selected work, <span className="text-moss">filtered by what it demonstrates</span>.
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-8 text-muted">
            A category index of projects from machine learning and ML deployment through data
            science, analytics and data engineering. Some projects sit in more than one category;
            that reflects the work, not a padding exercise.
          </p>
        </div>
      </header>

      <section className="container-page py-6">
        <div className="flex flex-col gap-4 rounded-3xl border border-line bg-paper p-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap gap-2" role="group" aria-label="Filter projects by category">
            {categories.map((category) => {
              const isActive = active === category.id;
              return (
                <button
                  key={category.id}
                  type="button"
                  onClick={() => setActive(category.id)}
                  aria-pressed={isActive}
                  className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-2 text-xs font-semibold transition-colors ${
                    isActive
                      ? 'border-ink bg-ink text-paper'
                      : 'border-line bg-ivory/60 text-muted hover:border-moss hover:text-ink'
                  }`}
                >
                  {category.label}
                  <span
                    className={`rounded-full px-1.5 py-0.5 text-[9px] ${
                      isActive ? 'bg-paper/15 text-paper' : 'bg-white text-muted'
                    }`}
                  >
                    {counts[category.id] ?? 0}
                  </span>
                </button>
              );
            })}
          </div>
          <button
            type="button"
            onClick={() => setActive('all')}
            className="inline-flex items-center justify-center gap-2 self-start rounded-full border border-line px-3.5 py-2 text-xs font-semibold text-muted transition-colors hover:border-moss hover:text-ink sm:self-auto"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Reset
          </button>
        </div>

        <div
          className="mt-4 rounded-2xl border border-line bg-paper/65 px-4 py-3 text-sm leading-6 text-muted"
          aria-live="polite"
        >
          <p className="font-semibold text-ink">
            Showing {filtered.length} of {projects.length} projects
          </p>
          <p className="mt-0.5">
            {active === 'all'
              ? 'The full selected index. Featured projects appear first on the homepage.'
              : `${categoryLabel(active)} projects only. Use “Reset filters” to return to the full index.`}
          </p>
        </div>

        {filtered.length > 0 ? (
          <div key={active} className="mt-5 grid gap-5 md:grid-cols-2">
            {filtered.map((project: Project, index) => (
              <Reveal key={project.slug} delay={Math.min(index, 6) * 45}>
                <ProjectCard project={project} />
              </Reveal>
            ))}
          </div>
        ) : (
          <div className="mt-8 rounded-3xl border border-line bg-paper p-10 text-center">
            <p className="font-serif text-2xl text-ink">No projects in this filter yet.</p>
            <p className="mt-2 text-sm text-muted">Try another category or reset the index.</p>
            <button
              type="button"
              onClick={() => setActive('all')}
              className="btn mt-5 bg-ink text-paper"
            >
              Show all work <ArrowUpRight className="h-4 w-4" />
            </button>
          </div>
        )}
      </section>

      <section className="container-page pb-24">
        <div className="rounded-3xl border border-line bg-paper p-6 sm:p-8">
          <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-moss">
            Audit note
          </p>
          <p className="mt-3 max-w-4xl text-sm leading-7 text-muted">
            The repository audit includes additional coursework, practice exercises and dashboards
            that are not prominent enough to feature here. The index is deliberately a selection,
            not a claim that every repository is equally strong. The fraud project&apos;s current
            API test/decision-string mismatch is documented in its case study rather than hidden.
          </p>
        </div>
      </section>
    </div>
  );
}
