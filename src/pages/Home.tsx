import { ArrowRight, Workflow } from 'lucide-react';
import { Link } from 'react-router-dom';
import { ProjectCard } from '../components/ProjectCard';
import { Reveal } from '../components/Reveal';
import {
  CertificationsSection,
  ContactSection,
  SkillsSection,
} from '../components/Sections';
import { usePageMeta } from '../components/usePageMeta';
import { featuredProjects, projects } from '../data/projects';

const moreWork = projects.filter((project) => !project.featured).slice(0, 6);
const featuredOrder = [
  'digital-payment-fraud-detection',
  'health-data-quality-monitor',
  'diabetes-prediction',
  'british-airways-data-science',
];
const featured = featuredOrder.flatMap((slug) => {
  const project = featuredProjects.find((item) => item.slug === slug);
  return project ? [project] : [];
});

export function Home() {
  usePageMeta(
    'June Wangari Kamau | Data Scientist & ML Engineer',
    'Data science and machine learning projects: fraud detection, data quality, predictive modelling and deployment.',
  );

  return (
    <div>
      <section id="about" className="bg-paper py-24 sm:py-28">
        <div className="container-page">
          <div className="grid gap-12 lg:grid-cols-[1.1fr_.9fr] lg:gap-20">
            <Reveal>
              <p className="eyebrow">About me</p>
              <h2 className="mt-5 section-title">
                Data scientist and machine learning engineer.
              </h2>
              <div className="mt-7 space-y-5 text-base leading-8 text-muted">
                <p>
                  I hold a BSc in Information Technology from Multimedia University of Kenya.
                  My work focuses on applied data science and machine learning: predictive
                  modelling, fraud/risk use cases, data-quality pipelines and deploying a model
                  behind an interface.
                </p>
                <p>
                  I am interested in fraud detection and risk modelling, predictive modelling,
                  AI/ML systems, data engineering and data quality. The work I show starts with
                  the decision, then the data, then an honest evaluation and a clear path to
                  deployment.
                </p>
              </div>
            </Reveal>

            <Reveal delay={100}>
              <div className="rounded-3xl border border-line bg-ivory p-6 sm:p-8">
                <div className="flex items-center justify-between gap-4">
                  <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-moss">
                    Focus / education
                  </p>
                  <Workflow className="h-5 w-5 text-moss/50" />
                </div>

                <div className="mt-6 space-y-5">
                  <div>
                    <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-moss">
                      Education
                    </p>
                    <p className="mt-2 text-sm leading-7 text-ink/80">
                      BSc Information Technology, Multimedia University of Kenya.
                    </p>
                  </div>
                  <div>
                    <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-moss">
                      Focus
                    </p>
                    <p className="mt-2 text-sm leading-7 text-ink/80">
                      Applied data science, ML engineering, predictive modelling, fraud/risk,
                      data quality and deployment.
                    </p>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <SkillsSection />

      <section id="projects" className="bg-ivory py-24 sm:py-28">
        <div className="container-page">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <Reveal>
              <p className="eyebrow">Selected work</p>
              <h2 className="mt-5 section-title">
                Data science and ML projects.
              </h2>
              <p className="mt-5 max-w-2xl text-base leading-8 text-muted">
                Four featured projects, plus additional data work. Each case study links to the
                repository and the evidence behind it.
              </p>
            </Reveal>
            <Link
              to="/projects"
              className="group inline-flex shrink-0 items-center gap-2 rounded-full border border-line bg-paper px-4 py-2.5 text-sm font-semibold text-ink transition-colors hover:border-moss hover:text-moss"
            >
              Browse all projects
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>

          <div className="mt-12 grid gap-5 md:grid-cols-2">
            {featured.map((project, index) => (
              <Reveal key={project.slug} delay={(index % 2) * 90}>
                <ProjectCard project={project} />
              </Reveal>
            ))}
          </div>

          <div className="mt-16">
            <div className="flex items-end justify-between gap-4">
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-moss">
                  Also selected
                </p>
                <h3 className="mt-2 font-serif text-2xl text-ink sm:text-3xl">
                  More data projects
                </h3>
              </div>
              <p className="max-w-xs text-xs leading-6 text-muted">
                Analytics, data quality and data engineering.
              </p>
            </div>

            <div className="mt-6 grid gap-5 md:grid-cols-2">
              {moreWork.map((project, index) => (
                <Reveal key={project.slug} delay={(index % 3) * 60}>
                  <ProjectCard project={project} compact />
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      <CertificationsSection />
      <ContactSection />
    </div>
  );
}
