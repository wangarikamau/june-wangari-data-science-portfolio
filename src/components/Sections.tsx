import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowUpRight,
  BarChart3,
  Database,
  ExternalLink,
  FileCheck2,
  Github,
  Linkedin,
  Mail,
  ServerCog,
  Workflow,
} from 'lucide-react';
import { ContactForm } from './ContactForm';
import { projects } from '../data/projects';

const groups = [
  {
    icon: BarChart3,
    title: 'Programming & data processing',
    note: 'Working level, demonstrated in analysis and modelling work.',
    skills: ['Python', 'SQL', 'Pandas', 'NumPy', 'Git', 'GitHub'],
  },
  {
    icon: Workflow,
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

type CertificationTrack = 'Data & ML' | 'Cloud & IT' | 'Foundations';

type Certification = {
  issuer: string;
  name: string;
  date: string;
  note: string;
  track: CertificationTrack;
  credentialUrl?: string;
};

const certifications: Certification[] = [
  {
    issuer: 'DisasterReady',
    name: 'MEAL Essentials',
    date: 'Mar 2026',
    note: 'Monitoring, evaluation, accountability and learning fundamentals.',
    track: 'Data & ML',
  },
  {
    issuer: 'Cisco',
    name: 'IT Customer Support Basics',
    date: 'Nov 2025',
    note: 'Customer support and IT service fundamentals.',
    track: 'Cloud & IT',
    credentialUrl:
      'https://credly.com/badges/69335877-c587-4012-9865-c48b03bd3ffc/linked_in_profile?trk=public_profile_certification-title',
  },
  {
    issuer: 'Cisco',
    name: 'Operating Systems Support',
    date: 'Nov 2025',
    note: 'Operating-system support and troubleshooting basics.',
    track: 'Cloud & IT',
    credentialUrl:
      'https://credly.com/badges/b0fd0c48-1539-4d52-888c-ec611452810a/linked_in_profile?trk=public_profile_certification-title',
  },
  {
    issuer: 'Cisco',
    name: 'Introduction to Data Science',
    date: 'Apr 2025',
    note: 'Data-science foundations from Cisco Networking Academy.',
    track: 'Data & ML',
    credentialUrl:
      'https://credly.com/badges/cefed591-ab75-4a4e-9690-28b1118e7aa8/linked_in_profile?trk=public_profile_certification-title',
  },
  {
    issuer: 'Google Cloud',
    name: 'Introduction to AI and Machine Learning',
    date: 'Mar 2025',
    note: 'AI and machine-learning concepts on Google Cloud.',
    track: 'Data & ML',
  },
  {
    issuer: 'ALX Kenya',
    name: 'AI Career Essentials',
    date: 'Dec 2024',
    note: 'AI career essentials and professional practice.',
    track: 'Data & ML',
  },
  {
    issuer: 'Cisco Networking Academy',
    name: 'Cisco Data Analytics Essentials',
    date: 'Dec 2024',
    note: 'Data-analytics fundamentals and practical workflow.',
    track: 'Data & ML',
    credentialUrl:
      'https://credly.com/badges/e90be022-0b89-4e27-9e06-a8b8b6163274/public_url?trk=public_profile_certification-title',
  },
  {
    issuer: 'freeCodeCamp',
    name: 'Responsive Web Design',
    date: 'May 2023',
    note: 'Responsive HTML and CSS foundations.',
    track: 'Foundations',
    credentialUrl:
      'https://freecodecamp.org/certification/Wangari_kamau/responsive-web-design',
  },
  {
    issuer: 'Cisco Networking Academy',
    name: 'Introduction to Cyber Security',
    date: 'Apr 2023',
    note: 'Cybersecurity fundamentals.',
    track: 'Foundations',
    credentialUrl:
      'https://credly.com/badges/9639d79c-9d1b-4758-bf88-3927791bb072/public_url?trk=public_profile_certification-title',
  },
  {
    issuer: 'Safra Data',
    name: 'Python for Data Science and Machine Learning',
    date: 'Date not listed',
    note: 'Python, data science and machine-learning fundamentals.',
    track: 'Data & ML',
  },
  {
    issuer: 'Microsoft Learn',
    name: 'Introduction to Machine Learning Operations (MLOps)',
    date: 'Nov 2026',
    note: 'MLOps concepts and the operational side of models.',
    track: 'Data & ML',
  },
  {
    issuer: 'Kaggle',
    name: 'Pandas course',
    date: 'Jun 2025',
    note: 'Practical data processing with Pandas.',
    track: 'Data & ML',
  },
];

const certificationTracks: Array<'All' | CertificationTrack> = [
  'All',
  'Data & ML',
  'Cloud & IT',
  'Foundations',
];

export function SkillsSection() {
  const [activeSkill, setActiveSkill] = useState<string | null>(null);
  const matchingProjects = activeSkill
    ? projects.filter((project) => project.technologies.includes(activeSkill))
    : [];

  return (
    <section id="skills" className="bg-paper py-24 sm:py-28">
      <div className="container-page">
        <div className="grid gap-10 lg:grid-cols-[.8fr_1.2fr] lg:items-end">
          <div>
            <p className="eyebrow">Technical skills</p>
            <h2 className="mt-5 section-title">Tools that support the work, not the artwork.</h2>
          </div>
          <p className="section-intro">
            Skills are grouped by how they are used. The projects show the context: a fraud
            API, a balanced classifier, a data-quality pipeline or an analytics dashboard. No
            percentage bars are used because they imply precision that the evidence does not
            provide. Select a skill to trace it to the projects that list it.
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
              {group.skills.map((skill) => {
                const isActive = activeSkill === skill;
                return (
                  <button
                    key={skill}
                    type="button"
                    onClick={() => setActiveSkill(isActive ? null : skill)}
                    aria-pressed={isActive}
                    className={`chip transition-colors ${
                      isActive
                        ? 'bg-ink text-paper hover:bg-ink'
                        : 'bg-paper/80 hover:border-moss hover:text-ink'
                    }`}
                  >
                    {skill}
                  </button>
                );
              })}
            </div>
          </div>
        ))}
      </div>

      <div className="container-page mt-4 rounded-3xl border border-line bg-paper p-5 sm:p-6">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-moss">
              Skill trace
            </p>
            <h3 className="mt-2 font-serif text-2xl text-ink">
              {activeSkill ? `Projects using ${activeSkill}` : 'Trace a skill to the work'}
            </h3>
          </div>
          {activeSkill ? (
            <button
              type="button"
              onClick={() => setActiveSkill(null)}
              className="inline-flex items-center gap-2 self-start rounded-full border border-line px-3 py-1.5 text-xs font-semibold text-muted transition-colors hover:border-moss hover:text-ink"
            >
              Clear
              <ArrowUpRight className="h-3.5 w-3.5" />
            </button>
          ) : null}
        </div>

        <div className="mt-4" aria-live="polite">
          {activeSkill ? (
            matchingProjects.length > 0 ? (
              <div className="grid gap-3 sm:grid-cols-2">
                {matchingProjects.map((project) => (
                  <Link
                    key={project.slug}
                    to={`/projects/${project.slug}`}
                    className="group flex items-start justify-between gap-4 rounded-2xl border border-line bg-ivory/50 p-4 transition-colors hover:border-moss"
                  >
                    <span>
                      <span className="block text-sm font-semibold text-ink">
                        {project.title}
                      </span>
                      <span className="mt-1 block text-xs leading-5 text-muted">
                        {project.shortDescription}
                      </span>
                    </span>
                    <ArrowUpRight className="mt-0.5 h-4 w-4 shrink-0 text-muted transition-transform group-hover:translate-x-0.5 group-hover:text-moss" />
                  </Link>
                ))}
              </div>
            ) : (
              <p className="text-sm leading-7 text-muted">
                No project lists this exact skill label. Try a concrete tool such as Python,
                SQL, Pandas, Power BI or Docker. Method labels like “Classification” may be
                concepts rather than listed technologies.
              </p>
            )
          ) : (
            <p className="text-sm leading-7 text-muted">
              Choose a skill above. The panel shows the projects whose technology lists include
              it, so you can check the claim against the work rather than a proficiency bar.
            </p>
          )}
        </div>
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
  const [certTrack, setCertTrack] = useState<'All' | CertificationTrack>('All');
  const visibleCertifications =
    certTrack === 'All'
      ? certifications
      : certifications.filter((certification) => certification.track === certTrack);

  return (
    <section id="certifications" className="bg-ivory py-24 sm:py-28">
      <div className="container-page">
        <div className="grid gap-10 lg:grid-cols-[.8fr_1.2fr] lg:items-end">
          <div>
            <p className="eyebrow">Certifications</p>
            <h2 className="mt-5 section-title">Certifications I hold.</h2>
          </div>
          <p className="section-intro">
            These are the certifications on my public LinkedIn profile, including related
            achievement posts. I have not invented credential URLs or completion dates where
            those details were not available. Use the filters to focus on data and ML, cloud/IT
            or foundational credits.
          </p>

          <div
            className="mt-8 flex flex-wrap gap-2"
            role="group"
            aria-label="Filter certifications by track"
          >
            {certificationTracks.map((track) => {
              const isActive = certTrack === track;
              return (
                <button
                  key={track}
                  type="button"
                  onClick={() => setCertTrack(track)}
                  aria-pressed={isActive}
                  className={`rounded-full border px-3.5 py-2 text-xs font-semibold transition-colors ${
                    isActive
                      ? 'border-ink bg-ink text-paper'
                      : 'border-line bg-paper/70 text-muted hover:border-moss hover:text-ink'
                  }`}
                >
                  {track}
                </button>
              );
            })}
          </div>
          <p className="mt-3 text-xs leading-5 text-muted" aria-live="polite">
            Showing {visibleCertifications.length} credentials
          </p>
        </div>

        <div className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {visibleCertifications.map((certification) => (
            <article
              key={`${certification.issuer}-${certification.name}`}
              className="flex flex-col rounded-3xl border border-line bg-paper p-6"
            >
              <div className="flex items-start justify-between gap-4">
                <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-moss">
                  {certification.issuer}
                </span>
                <span className="rounded-full bg-ivory px-2.5 py-1 text-[10px] text-muted">
                  {certification.date}
                </span>
              </div>
              <h3 className="mt-6 font-serif text-2xl leading-tight text-ink">
                {certification.name}
              </h3>
              <p className="mt-3 text-sm leading-7 text-muted">{certification.note}</p>
              <div className="mt-auto flex items-center justify-between gap-3 border-t border-line pt-4">
                <span className="text-[10px] uppercase tracking-[0.14em] text-muted">
                  {certification.track}
                </span>
                {certification.credentialUrl ? (
                  <a
                    href={certification.credentialUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-ink hover:text-moss"
                  >
                    Credential
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                ) : (
                  <span className="text-[11px] leading-5 text-muted">No public link</span>
                )}
              </div>
            </article>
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

            <p className="mt-6 text-xs leading-5 text-white/50">
              Data science · machine learning · data quality · deployment. Open to data
              science, machine learning and data engineering roles.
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
