import {
  BarChart3,
  Database,
  FileCheck2,
  Github,
  Linkedin,
  Mail,
  ServerCog,
  Sparkles,
} from 'lucide-react';
import { ContactForm } from './ContactForm';

const groups = [
  {
    icon: BarChart3,
    title: 'Programming & data processing',
    note: 'Working level, demonstrated in analysis and modelling work.',
    skills: ['Python', 'SQL', 'Pandas', 'NumPy', 'Git', 'GitHub'],
  },
  {
    icon: Sparkles,
    title: 'Machine learning',
    note: 'Project-level use; not a claim of advanced research expertise.',
    skills: [
      'Scikit-learn',
      'XGBoost',
      'Classification',
      'Feature engineering',
      'Model evaluation',
      'Imbalanced data',
      'ROC-AUC / PR-AUC',
      'Predictive modelling',
    ],
  },
  {
    icon: ServerCog,
    title: 'ML engineering',
    note: 'Local/containerised workflows with documented deployment boundaries.',
    skills: [
      'MLflow',
      'FastAPI',
      'Pydantic',
      'Streamlit',
      'Docker',
      'Docker Compose',
      'Pytest',
      'Model deployment',
    ],
  },
  {
    icon: BarChart3,
    title: 'Data visualization',
    note: 'Exploration and reporting, including draft dashboard artifacts.',
    skills: [
      'Matplotlib',
      'Seaborn',
      'Power BI',
      'Tableau',
      'DAX',
      'Power Query',
      'Excel',
    ],
  },
  {
    icon: Database,
    title: 'Databases & data quality',
    note: 'Relational concepts and validation used in real project workflows.',
    skills: [
      'PostgreSQL',
      'MySQL',
      'SQLite',
      'Relational modelling',
      'Data validation',
      'Anomaly detection',
      'Reporting metrics',
    ],
  },
];

const certifications = [
  {
    issuer: 'Kaggle',
    name: 'Data Science certification',
    year: '2025',
    note: 'Completed data-science learning pathway.',
  },
  {
    issuer: 'Cisco Networking Academy',
    name: 'Introduction to Data Science',
    year: '2025',
    note: 'Course certificate from public LinkedIn activity.',
  },
  {
    issuer: 'Kaggle',
    name: 'Pandas course',
    year: '2025',
    note: 'Completed practical data-processing course.',
  },
];

export function SkillsSection() {
  return (
    <section id="skills" className="bg-paper py-24 sm:py-28">
      <div className="container-page">
        <div className="grid gap-10 lg:grid-cols-[.8fr_1.2fr] lg:items-end">
          <div>
            <p className="eyebrow">Technical skills</p>
            <h2 className="mt-5 section-title">Tools that support the work, not the artwork.</h2>
          </div>
          <p className="section-intro">
            Skills are grouped by how they are used. The projects show the context: a fraud API, a
            balanced classifier, a data-quality pipeline or an analytics dashboard. No percentage
            bars are used because they imply precision that the evidence does not provide.
          </p>
        </div>
      </div>

      <div className="container-page mt-12 grid gap-4 md:grid-cols-2 lg:mt-16">
        {groups.map((group) => (
          <div
            key={group.title}
            className="rounded-3xl border border-line bg-ivory/65 p-6 transition-colors hover:border-moss/30 sm:p-7"
          >
            <div className="flex items-start gap-3">
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-moss/10 text-moss">
                <group.icon className="h-5 w-5" />
              </span>
              <div>
                <h3 className="text-lg font-semibold text-ink">{group.title}</h3>
                <p className="mt-1 text-xs leading-5 text-muted">{group.note}</p>
              </div>
            </div>
            <div className="mt-5 flex flex-wrap gap-2">
              {group.skills.map((skill) => (
                <span key={skill} className="chip bg-paper/80">
                  {skill}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className="container-page mt-8 rounded-2xl border border-line bg-paper p-5 sm:p-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
          <div className="flex gap-3">
            <FileCheck2 className="mt-0.5 h-5 w-5 shrink-0 text-moss" />
            <p className="text-sm leading-7 text-muted">
              <span className="font-semibold text-ink">Depth is shown by evidence.</span>{' '}
              Python and SQL are used repeatedly; MLflow/FastAPI/Docker are demonstrated in the
              fraud project; Power BI/Tableau appear in analytics projects. Where experience is
              introductory or course-based, the case study and README do not claim more than that.
            </p>
          </div>
          <a
            href="https://github.com/wangarikamau"
            target="_blank"
            rel="noreferrer"
            className="inline-flex shrink-0 items-center gap-2 text-sm font-semibold text-ink hover:text-moss"
          >
            <Github className="h-4 w-4" />
            Inspect the repositories
          </a>
        </div>
      </div>
    </section>
  );
}

export function CertificationsSection() {
  return (
    <section id="certifications" className="bg-ivory py-24 sm:py-28">
      <div className="container-page">
        <div className="grid gap-10 lg:grid-cols-[.8fr_1.2fr] lg:items-end">
          <div>
            <p className="eyebrow">Certifications</p>
            <h2 className="mt-5 section-title">Credentials, kept in context.</h2>
          </div>
          <p className="section-intro">
            These are the certifications identified from my public LinkedIn profile and
            activity during the audit. I have not invented credential URLs or completion
            dates where those details were not available.
          </p>
        </div>

        <div className="mt-10 grid gap-4 md:grid-cols-3">
          {certifications.map((certification) => (
            <div
              key={certification.name}
              className="rounded-3xl border border-line bg-paper p-6"
            >
              <div className="flex items-center justify-between gap-4">
                <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-moss">
                  {certification.issuer}
                </span>
                <span className="rounded-full bg-ivory px-2.5 py-1 text-[10px] text-muted">
                  {certification.year}
                </span>
              </div>
              <h3 className="mt-6 font-serif text-2xl leading-tight text-ink">
                {certification.name}
              </h3>
              <p className="mt-3 text-sm leading-7 text-muted">{certification.note}</p>
            </div>
          ))}
        </div>

        <div className="mt-6 flex flex-col gap-3 rounded-2xl border border-line bg-paper/70 p-5 text-sm leading-7 text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>
            <span className="font-semibold text-ink">Profile:</span>{' '}
            <a
              className="text-ink underline decoration-moss/40 underline-offset-4 hover:text-moss"
              href="https://www.linkedin.com/in/junewangarikamau"
              target="_blank"
              rel="noreferrer"
            >
              linkedin.com/in/junewangarikamau
            </a>
          </p>
          <p>Last reviewed 28 Dec 2026</p>
        </div>
      </div>
    </section>
  );
}

export function ContactSection() {
  return (
    <section id="contact" className="bg-ink py-24 text-paper sm:py-28">
      <div className="container-page">
        <div className="grid gap-12 lg:grid-cols-[1.05fr_.95fr] lg:items-start">
          <div>
            <p className="eyebrow text-[#9ac7b8]">Let&apos;s connect</p>
            <h2 className="mt-5 font-serif text-4xl leading-[1.02] tracking-[-0.035em] text-paper sm:text-5xl lg:text-[4rem]">
              A role worth a real conversation.
            </h2>
            <p className="mt-5 max-w-xl text-base leading-8 text-white/65">
              I am open to data science, machine learning and ML engineering roles where the work
              involves messy data, honest evaluation and a deployable path. I am especially
              interested in fraud/risk, predictive modelling, data quality and applied AI systems.
            </p>

            <div className="mt-8 space-y-3">
              <a
                href="mailto:kamauwangari67@gmail.com"
                className="group flex items-center justify-between gap-4 rounded-2xl border border-white/10 bg-white/[0.04] px-5 py-4 transition-colors hover:border-white/25"
              >
                <span className="flex items-center gap-3">
                  <Mail className="h-5 w-5 text-[#9ac7b8]" />
                  <span>
                    <span className="block text-[10px] uppercase tracking-[0.16em] text-white/70">
                      Email
                    </span>
                    <span className="text-sm font-medium text-paper">
                      kamauwangari67@gmail.com
                    </span>
                  </span>
                </span>
                <Mail className="h-4 w-4 text-white/30 transition-transform group-hover:translate-x-1" />
              </a>

              <a
                href="https://www.linkedin.com/in/junewangarikamau"
                target="_blank"
                rel="noreferrer"
                className="group flex items-center justify-between gap-4 rounded-2xl border border-white/10 bg-white/[0.04] px-5 py-4 transition-colors hover:border-white/25"
              >
                <span className="flex items-center gap-3">
                  <Linkedin className="h-5 w-5 text-[#9ac7b8]" />
                  <span>
                    <span className="block text-[10px] uppercase tracking-[0.16em] text-white/70">
                      LinkedIn
                    </span>
                    <span className="text-sm font-medium text-paper">
                      June Wangari Kamau
                    </span>
                  </span>
                </span>
                <Linkedin className="h-4 w-4 text-white/30 transition-transform group-hover:translate-x-1" />
              </a>

              <a
                href="https://github.com/wangarikamau"
                target="_blank"
                rel="noreferrer"
                className="group flex items-center justify-between gap-4 rounded-2xl border border-white/10 bg-white/[0.04] px-5 py-4 transition-colors hover:border-white/25"
              >
                <span className="flex items-center gap-3">
                  <Github className="h-5 w-5 text-[#9ac7b8]" />
                  <span>
                    <span className="block text-[10px] uppercase tracking-[0.16em] text-white/70">
                      GitHub
                    </span>
                    <span className="text-sm font-medium text-paper">
                      wangarikamau / repositories
                    </span>
                  </span>
                </span>
                <Github className="h-4 w-4 text-white/30 transition-transform group-hover:translate-x-1" />
              </a>
            </div>

            <p className="mt-6 text-xs leading-5 text-white/35">
              Based in Kenya · available for remote or hybrid roles. No CV file was supplied, so I
              have not published a download link.
            </p>
          </div>

          <div className="lg:sticky lg:top-24">
            <div className="mb-4 flex items-center justify-between">
              <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#9ac7b8]">
                Send a message
              </p>
              <span className="text-[10px] text-white/35">Netlify Forms</span>
            </div>
            <ContactForm />
          </div>
        </div>
      </div>
    </section>
  );
}
