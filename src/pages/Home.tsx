import {
  ArrowRight,
  Github,
  Linkedin,
  Mail,
  Workflow,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { HeroArtifact } from '../components/HeroArtifact';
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
    'Early-career data scientist and machine learning engineer working on fraud detection, predictive modelling, data quality and ML deployment. Explore selected case studies and projects.',
  );

  return (
    <div>
      <section className="relative overflow-hidden bg-ink text-paper">
        <div className="pointer-events-none absolute inset-0 opacity-[0.16] noise" />
        <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(242,240,233,0.06)_1px,transparent_1px),linear-gradient(to_bottom,rgba(242,240,233,0.06)_1px,transparent_1px)] [background-size:72px_72px]" />
        <div className="container-page relative py-28 lg:py-36">
          <div className="grid items-center gap-14 lg:grid-cols-[1.08fr_.92fr] lg:gap-16">
            <div>
              <p className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#9ac7b8]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#8fc8b8]" />
                Early-career data scientist · ML engineer · applied AI
              </p>

              <h1 className="mt-7 max-w-4xl font-serif text-5xl leading-[0.98] tracking-[-0.045em] sm:text-6xl lg:text-[5.4rem]">
                Data science with an{' '}
                <span className="text-[#a9d2c1]">engineering spine</span>.
              </h1>

              <p className="mt-7 max-w-2xl text-base leading-8 text-white/70 sm:text-lg">
                I&apos;m June, a data scientist and machine learning engineer. I like problems
                where the data is messy, the decision matters, and the model has to survive
                contact with an actual system — from raw files and validation rules to a tested,
                containerised prediction path.
              </p>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <a
                  href="#projects"
                  className="btn bg-paper text-ink hover:bg-mist"
                >
                  Explore selected work
                  <ArrowRight className="h-4 w-4" />
                </a>
                <a
                  href="https://github.com/wangarikamau"
                  target="_blank"
                  rel="noreferrer"
                  className="btn border border-white/20 text-white/85 hover:border-white/40 hover:bg-white/5"
                >
                  <Github className="h-4 w-4" />
                  GitHub
                </a>
              </div>

              <div className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-3 text-sm text-white/55">
                <a
                  href="https://www.linkedin.com/in/junewangarikamau"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 hover:text-paper"
                >
                  <Linkedin className="h-4 w-4" />
                  LinkedIn
                </a>
                <a
                  href="mailto:kamauwangari67@gmail.com"
                  className="inline-flex items-center gap-2 hover:text-paper"
                >
                  <Mail className="h-4 w-4" />
                  Email
                </a>
              </div>
            </div>

            <HeroArtifact />
          </div>

          <div className="mt-14 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/10 sm:grid-cols-4 lg:mt-20">
            {[
              ['Data science', 'question → data → decision'],
              ['Data quality', 'validation, completeness, anomalies'],
              ['Modelling', 'baselines, evaluation, thresholds'],
              ['Delivery', 'API, UI, packaging, tests'],
            ].map(([value, label]) => (
              <div key={label} className="bg-ink p-4 sm:p-5">
                <p className="font-serif text-xl text-paper">{value}</p>
                <p className="mt-1 text-[11px] leading-5 text-white/70">{label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="about" className="bg-paper py-24 sm:py-28">
        <div className="container-page">
          <div className="grid gap-12 lg:grid-cols-[1.1fr_.9fr] lg:gap-20">
            <Reveal>
              <p className="eyebrow">About me</p>
              <h2 className="mt-5 section-title">
                A data scientist who can move from question to working system.
              </h2>
              <div className="mt-7 space-y-5 text-base leading-8 text-muted">
                <p>
                  I hold a BSc in Information Technology from Multimedia University of Kenya.
                  My project work has focused on applied data science and machine learning:
                  predictive modelling, fraud/risk use cases, data-quality pipelines and the
                  practical side of putting a model behind an interface.
                </p>
                <p>
                  I am especially interested in fraud detection and risk modelling, applied data
                  science, predictive modelling, AI/ML systems, data engineering and deployment,
                  and data quality. I want my work to show more than exploratory analysis and a
                  dashboard: clean data, deliberate features, honest evaluation, reproducible
                  code and a clear path to deployment. This portfolio is data-science led: data
                  preparation, validation, feature engineering and evaluation are the core, with
                  deployment as the next step.
                </p>
                <p>
                  My approach is to start with the decision, then the data. What question is being
                  answered? What would change a decision? Which errors are more costly? That order
                  keeps the model accountable to a use case instead of becoming an end in itself.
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
                  {[
                    ['Education', 'BSc Information Technology, Multimedia University of Kenya.'],
                    ['Professional interests', 'Applied data science; ML engineering; predictive modelling; fraud detection and risk modelling; AI/ML systems; data engineering and model deployment; data quality.'],
                    ['How I work', 'Clarify the decision → inspect and validate the data → build a reproducible workflow → evaluate with the right metrics → document limits → package or hand off clearly.'],
                    ['What I am not claiming', 'This portfolio separates repository evidence from assumptions. Where a result is undocumented, a dashboard is a draft, or a demo is local-only, the case study says so.'],
                  ].map(([label, text]) => (
                    <div key={label} className="border-t border-line pt-4 first:border-t-0 first:pt-0">
                      <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-moss">
                        {label}
                      </p>
                      <p className="mt-2 text-sm leading-7 text-ink/80">{text}</p>
                    </div>
                  ))}
                </div>

                <div className="mt-6 rounded-2xl bg-paper p-4">
                  <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-muted">
                    Evidence note
                  </p>
                  <p className="mt-2 text-xs leading-6 text-muted">
                    Content is drawn from public GitHub repositories, the public portfolio and the
                    public LinkedIn profile. No training results, deployment claims or credential
                    details were invented.
                  </p>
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
                Four projects that show the path from raw data to a working system.
              </h2>
              <p className="mt-5 max-w-2xl text-base leading-8 text-muted">
                The featured work leads with data science: raw data, validation, modelling,
                evaluation and delivery. Machine learning engineering appears where the work
                needs a service, an interface or a reproducible deployment path.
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
                  Analytics, monitoring and data engineering
                </h3>
              </div>
              <p className="max-w-xs text-xs leading-6 text-muted">
                Relevant work that demonstrates data handling, SQL/Power BI and decision support.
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

      <section className="bg-mossDeep py-24 text-paper sm:py-28">
        <div className="container-page">
          <div className="grid gap-10 lg:grid-cols-[.9fr_1.1fr] lg:items-end">
            <div>
              <p className="eyebrow text-[#9ac7b8]">How I work</p>
              <h2 className="mt-5 section-title">From messy raw data to a decision someone can use.</h2>
            </div>
            <p className="max-w-xl text-base leading-8 text-white/65">
              The workflow is deliberate. It reduces the chance that a polished notebook hides a
              data problem, an unhelpful metric or a deployment step nobody tested.
            </p>
          </div>

          <div className="mt-12 grid gap-px overflow-hidden rounded-3xl border border-white/10 bg-white/10 sm:grid-cols-2 lg:grid-cols-5">
            {[
              ['01', 'Understand', 'Define the question, decision and cost of error.'],
              ['02', 'Prepare', 'Assess data quality, transform and engineer features.'],
              ['03', 'Model / evaluate', 'Compare baselines, choose metrics and test honestly.'],
              ['04', 'Deploy / monitor', 'Package, serve and observe the operating context.'],
              ['05', 'Communicate', 'Document what works, what does not and what comes next.'],
            ].map(([number, title, body]) => (
              <div key={number} className="bg-mossDeep p-5 sm:p-6">
                <p className="font-serif text-3xl text-[#8fc8b8]">{number}</p>
                <h3 className="mt-8 text-sm font-semibold text-paper">{title}</h3>
                <p className="mt-2 text-xs leading-6 text-white/70">{body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CertificationsSection />
      <ContactSection />
    </div>
  );
}
