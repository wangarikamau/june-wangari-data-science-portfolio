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

const featuredOrder = [
  'digital-payment-fraud-detection',
  'health-data-quality-monitor',
  'diabetes-prediction',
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
                Fraud detection, data quality and predictive modelling. Three featured
                projects, each with a case study and repository evidence; the rest are on the
                project index.
              </p>
            </Reveal>
            <div className="flex shrink-0 flex-wrap items-center gap-2">
              <span className="rounded-full border border-line bg-paper px-3 py-1.5 text-xs font-semibold text-ink">
                Fraud / risk
              </span>
              <span className="rounded-full border border-line bg-paper px-3 py-1.5 text-xs font-semibold text-ink">
                Data quality
              </span>
              <span className="rounded-full border border-line bg-paper px-3 py-1.5 text-xs font-semibold text-ink">
                Predictive modelling
              </span>
            </div>
          </div>

          <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {featured.map((project, index) => (
              <Reveal key={project.slug} delay={index * 80}>
                <ProjectCard project={project} />
              </Reveal>
            ))}
          </div>

          <Link
            to="/projects"
            className="group relative mt-8 block overflow-hidden rounded-3xl bg-ink p-8 text-paper transition-colors duration-300 hover:bg-[#10282a] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9ac7b8] focus-visible:ring-offset-2 focus-visible:ring-offset-ivory sm:p-10"
          >
            <div
              className="pointer-events-none absolute -right-16 -top-20 h-64 w-64 rounded-full border border-white/10"
              aria-hidden="true"
            />
            <div
              className="pointer-events-none absolute -right-4 -top-8 h-40 w-40 rounded-full border border-white/10"
              aria-hidden="true"
            />
            <div className="relative flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#9ac7b8]">
                  Project index
                </p>
                <h3 className="mt-3 max-w-xl font-serif text-3xl leading-tight sm:text-4xl">
                  See all {projects.length} data science projects.
                </h3>
                <p className="mt-3 max-w-xl text-sm leading-7 text-white/70">
                  Analytics, data quality and ML engineering work, filtered by category and
                  linked to the repository evidence.
                </p>
              </div>
              <span className="inline-flex items-center gap-2 self-start rounded-full border border-white/20 px-4 py-2.5 text-sm font-semibold transition-colors group-hover:border-[#9ac7b8] group-hover:text-[#9ac7b8] sm:self-auto">
                Browse all projects
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </span>
            </div>
          </Link>
        </div>
      </section>

      <CertificationsSection />
      <ContactSection />
    </div>
  );
}
