import { ArrowDown, BrainCircuit, Database, Ship, Workflow } from 'lucide-react';

const steps = [
  {
    icon: Database,
    title: 'Raw data',
    body: 'Understand the source, grain and decision before cleaning.',
  },
  {
    icon: Workflow,
    title: 'Prepare / engineer',
    body: 'Validate, transform and build features that are available at prediction time.',
  },
  {
    icon: BrainCircuit,
    title: 'Model / evaluate',
    body: 'Compare baselines, choose metrics for the real cost of error, and test honestly.',
  },
  {
    icon: Ship,
    title: 'Deploy / monitor',
    body: 'Package, serve and observe the model in its actual operating context.',
  },
];

export function HeroArtifact() {
  return (
    <div className="relative">
      <div className="absolute -right-6 -top-6 h-32 w-32 rounded-full bg-[#b9d9cb]/40 blur-2xl" />
      <div className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-ink p-5 text-paper shadow-lift sm:p-7">
        <div className="flex items-center justify-between gap-4">
          <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#9ac7b8]">
            Selected evidence
          </p>
          <span className="rounded-full border border-white/15 px-2.5 py-1 text-[10px] text-white/70">
            14 projects
          </span>
        </div>

        <div className="mt-7 space-y-3">
          {steps.map((step, index) => (
            <div key={step.title} className="flex items-start gap-3">
              <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full border border-white/15 text-[10px] text-white/60">
                {String(index + 1).padStart(2, '0')}
              </span>
              <step.icon className="mt-1 h-4 w-4 text-[#9ac7b8]" />
              <div className="min-w-0">
                <p className="text-sm font-semibold">{step.title}</p>
                <p className="text-xs leading-5 text-white/70">{step.body}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-6 rounded-2xl border border-white/10 bg-white/[0.06] p-4">
          <div className="flex items-center justify-between gap-3">
            <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[#9ac7b8]">
              Example: fraud review
            </p>
            <span className="text-[10px] text-white/70">Test set</span>
          </div>
          <div className="mt-3 grid grid-cols-2 gap-2">
            <div>
              <p className="text-[10px] text-white/70">PR-AUC</p>
              <p className="font-serif text-2xl">0.9278</p>
            </div>
            <div>
              <p className="text-[10px] text-white/70">Recall</p>
              <p className="font-serif text-2xl">0.7564</p>
            </div>
          </div>
          <div className="mt-3 flex items-center justify-between border-t border-white/10 pt-3 text-[10px] text-white/70">
            <span>XGBoost · threshold 0.95</span>
            <span>No public demo</span>
          </div>
        </div>

        <p className="mt-4 text-[10px] leading-5 text-white/50">
          Metrics are from the fraud-detection repository. No live endpoint is claimed.
        </p>
      </div>
      <div className="mt-4 flex items-center gap-2 text-xs text-white/70">
        <ArrowDown className="h-3.5 w-3.5" />
        Evidence, not decoration
      </div>
    </div>
  );
}
