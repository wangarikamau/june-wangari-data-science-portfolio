import type { Project } from '../data/projects';

export function ProjectVisual({
  project,
  variant,
}: {
  project: Project;
  variant: 'fraud' | 'diabetes' | 'analysis' | 'sql' | 'dashboard' | 'health';
}) {
  if (project.image) {
    return (
      <img
        src={project.image}
        alt={project.imageAlt}
        className="h-full w-full object-cover"
      />
    );
  }

  if (variant === 'fraud') {
    return (
      <div className="flex h-full flex-col justify-between bg-[#0b1b20] p-5 text-white sm:p-6">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#8fc8b8]">
              PaySim · transaction review
            </p>
            <p className="mt-3 font-serif text-3xl leading-none">XGBoost</p>
          </div>
          <span className="rounded-full border border-white/15 px-2.5 py-1 text-[10px] uppercase tracking-wider text-white/60">
            MLflow
          </span>
        </div>

        <div className="mt-6 rounded-xl border border-white/10 bg-white/[0.06] p-3 font-mono text-[11px] leading-5 text-[#c9d7d2]">
          <div>
            <span className="text-[#8fc8b8]">type</span> TRANSFER
          </div>
          <div>
            <span className="text-[#8fc8b8]">amount</span> 1000
          </div>
          <div>
            <span className="text-[#8fc8b8]">oldbalanceOrg</span> 1000
          </div>
          <div>
            <span className="text-[#8fc8b8]">oldbalanceDest</span> 0
          </div>
          <div className="mt-2 border-t border-white/10 pt-2 text-[#f0c48b]">
            risk_score 0.9925 → flag
          </div>
        </div>

        <div className="mt-5 grid grid-cols-[1fr_auto_auto] gap-2 text-[10px] text-white/55">
          <div>Actual →</div>
          <div>Pred. legit</div>
          <div>Pred. fraud</div>
          <div className="pt-1 text-white/75">Actual legit</div>
          <div className="tabular">88,121</div>
          <div className="tabular">93</div>
          <div className="text-white/75">Actual fraud</div>
          <div className="tabular">303</div>
          <div className="tabular font-semibold text-[#f0c48b]">941</div>
        </div>
        <p className="mt-2 text-[10px] text-white/35">Test-set confusion matrix · threshold 0.95</p>
      </div>
    );
  }

  if (variant === 'diabetes') {
    return (
      <div className="flex h-full flex-col justify-between bg-[#f7f4ec] p-5 text-ink sm:p-6">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#4e6b60]">
              Health tabular · validation
            </p>
            <p className="mt-3 font-serif text-3xl leading-none">XGBoost</p>
          </div>
          <span className="rounded-full border border-[#b9c9bf] px-2.5 py-1 text-[10px] uppercase tracking-wider text-[#466157]">
            Baseline
          </span>
        </div>

        <div className="mt-5 grid grid-cols-3 gap-2 text-center text-[10px]">
          <div />
          <div className="font-semibold text-[#466157]">Pred. 0</div>
          <div className="font-semibold text-[#466157]">Pred. 1</div>
          {[
            ['Actual 0', '22,057', '30,572'],
            ['Actual 1', '13,982', '73,389'],
          ].map(([row, a, b]) => (
            <div className="col-span-3 grid grid-cols-3 gap-2" key={row}>
              <div className="py-2 text-[#466157]">{row}</div>
              <div className="py-2 tabular">{a}</div>
              <div className="py-2 tabular font-semibold">{b}</div>
            </div>
          ))}
        </div>

        <div className="mt-4 grid grid-cols-2 gap-2 text-[11px]">
          <div className="rounded-lg bg-white/70 p-3 ring-1 ring-[#d9d5c8]">
            <p className="text-[#5b6961]">Validation accuracy</p>
            <p className="mt-1 font-serif text-2xl">0.6818</p>
          </div>
          <div className="rounded-lg bg-white/70 p-3 ring-1 ring-[#d9d5c8]">
            <p className="text-[#5b6961]">Validation ROC-AUC</p>
            <p className="mt-1 font-serif text-2xl">0.6295</p>
          </div>
        </div>
        <p className="mt-3 text-[10px] leading-4 text-[#69756d]">
          A modest, untuned baseline — not a production clinical model.
        </p>
      </div>
    );
  }

  if (variant === 'sql') {
    return (
      <div className="flex h-full flex-col justify-between bg-[#edf0e9] p-5 text-ink sm:p-6">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#4e6253]">
              Relational analysis
            </p>
            <p className="mt-3 font-serif text-3xl leading-none">SQL → BI</p>
          </div>
          <span className="rounded-full bg-[#173b36] px-2.5 py-1 text-[10px] uppercase tracking-wider text-white">
            PostgreSQL
          </span>
        </div>

        <div className="mt-5 grid grid-cols-2 gap-2">
          {['orders', 'order_items', 'payments', 'customers', 'reviews', 'deliveries'].map(
            (table, index) => (
              <div
                key={table}
                className="rounded-lg border border-[#c9cfc3] bg-white/70 p-3"
              >
                <div className="text-[10px] font-semibold uppercase tracking-wider text-[#5b6b5e]">
                  {String(index + 1).padStart(2, '0')} · {table}
                </div>
                <div className="mt-2 space-y-1">
                  <div className="h-1 w-3/4 rounded bg-[#aab7ab]" />
                  <div className="h-1 w-full rounded bg-[#cbd2c7]" />
                  <div className="h-1 w-2/3 rounded bg-[#cbd2c7]" />
                </div>
              </div>
            ),
          )}
        </div>
        <div className="mt-4 rounded-lg bg-[#173b36] p-3 font-mono text-[10px] leading-5 text-[#dce8df]">
          SELECT ... FROM orders JOIN order_items ... GROUP BY ...
        </div>
      </div>
    );
  }

  if (variant === 'dashboard') {
    return (
      <div className="flex h-full flex-col justify-between bg-[#f0ede3] p-5 text-ink sm:p-6">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#5b665c]">
              Dashboard view
            </p>
            <p className="mt-3 font-serif text-3xl leading-none">Report</p>
          </div>
          <span className="rounded-full border border-[#b8bdb0] px-2.5 py-1 text-[10px] uppercase tracking-wider text-[#536055]">
            BI
          </span>
        </div>

        <div className="mt-5 grid grid-cols-3 gap-2">
          {['KPI', 'Trend', 'Breakdown'].map((label, index) => (
            <div key={label} className="rounded-lg bg-white/65 p-3 ring-1 ring-[#d6d3c6]">
              <p className="text-[9px] uppercase tracking-wider text-[#6b756b]">{label}</p>
              <div className="mt-3 space-y-1.5">
                <div
                  className="h-2 rounded-full bg-[#173b36]/70"
                  style={{ width: `${100 - index * 18}%` }}
                />
                <div
                  className="h-2 rounded-full bg-[#5b8b7a]/60"
                  style={{ width: `${72 - index * 12}%` }}
                />
              </div>
            </div>
          ))}
        </div>

        <div className="mt-4 flex h-28 items-end gap-2 rounded-lg bg-white/55 p-3 ring-1 ring-[#d6d3c6]">
          {[42, 64, 50, 82, 68, 92, 74].map((height, index) => (
            <div
              key={index}
              className="flex-1 rounded-t-sm bg-[#173b36]/55"
              style={{ height: `${height}%` }}
            />
          ))}
        </div>
        <div className="mt-3 flex items-center justify-between text-[9px] uppercase tracking-wider text-[#6b756b]">
          <span>Period</span>
          <span>Category</span>
          <span>Performance</span>
        </div>
      </div>
    );
  }

  return (
    <div className="flex h-full flex-col justify-between bg-[#e9eee8] p-5 text-ink sm:p-6">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#516257]">
            Analytical workflow
          </p>
          <p className="mt-3 font-serif text-3xl leading-none">Data → decision</p>
        </div>
        <span className="rounded-full border border-[#b6c0b4] px-2.5 py-1 text-[10px] uppercase tracking-wider text-[#4f6054]">
          EDA
        </span>
      </div>

      <div className="mt-5 space-y-2">
        {[
          ['01', 'Understand the question', 'w-11/12'],
          ['02', 'Clean and prepare', 'w-4/5'],
          ['03', 'Analyse / model', 'w-3/4'],
          ['04', 'Communicate the decision', 'w-5/6'],
        ].map(([number, label, width]) => (
          <div key={number} className="flex items-center gap-3">
            <span className="w-5 text-[10px] font-semibold text-[#627165]">{number}</span>
            <div className={`h-7 rounded-md bg-white/65 ring-1 ring-[#cdd4c9] ${width}`} />
            <span className="w-28 truncate text-[10px] text-[#536155]">{label}</span>
          </div>
        ))}
      </div>

      <div className="mt-4 flex h-20 items-end gap-1.5">
        {[38, 55, 47, 72, 60, 84, 66].map((height, index) => (
          <div
            key={index}
            className="flex-1 rounded-t-sm bg-[#5c8474]/55"
            style={{ height: `${height}%` }}
          />
        ))}
      </div>
      <p className="text-[10px] leading-4 text-[#667267]">
        Qualitative workflow illustration; no fabricated data values.
      </p>
    </div>
  );
}
