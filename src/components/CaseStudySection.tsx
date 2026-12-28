import type { ReactNode } from 'react';
import type { CaseSection } from '../data/projects';

export function CaseStudySection({
  section,
  index,
}: {
  section: CaseSection;
  index: number;
}) {
  return (
    <section
      id={`section-${index}`}
      className="scroll-mt-28 border-b border-line py-10 last:border-0 sm:py-12"
      aria-labelledby={`section-title-${index}`}
    >
      <div className="grid gap-6 lg:grid-cols-[12rem_minmax(0,1fr)] lg:gap-10">
        <div>
          <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-moss">
            Step {String(index + 1).padStart(2, '0')}
          </p>
          <h3
            id={`section-title-${index}`}
            className="mt-3 font-serif text-2xl leading-tight text-ink sm:text-[1.7rem]"
          >
            {section.title}
          </h3>
        </div>

        <div className="max-w-4xl">
          <p className="text-base leading-8 text-muted">{section.body}</p>

          {section.bullets ? (
            <ul className="mt-5 space-y-3 border-l border-moss/25 pl-4">
              {section.bullets.map((bullet) => (
                <li key={bullet} className="relative text-sm leading-7 text-ink/80">
                  <span className="absolute -left-[1.35rem] top-2 h-1.5 w-1.5 rounded-full bg-moss" />
                  {bullet}
                </li>
              ))}
            </ul>
          ) : null}

          {section.table ? (
            <div className="mt-6 overflow-x-auto rounded-2xl border border-line bg-white/55">
              <table className="min-w-full text-left text-sm">
                <thead>
                  <tr className="border-b border-line bg-paper">
                    {section.table.headers.map((header) => (
                      <th
                        key={header}
                        scope="col"
                        className="px-4 py-3 text-[10px] font-semibold uppercase tracking-[0.14em] text-muted"
                      >
                        {header}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {section.table.rows.map((row, rowIndex) => (
                    <tr
                      key={`${row[0]}-${rowIndex}`}
                      className={rowIndex % 2 === 0 ? 'bg-white/35' : 'bg-transparent'}
                    >
                      {row.map((cell, cellIndex) => (
                        <td
                          key={`${cellIndex}-${cell}`}
                          className={`border-t border-line/70 px-4 py-3 align-top ${
                            cellIndex === 0 ? 'font-semibold text-ink' : 'text-muted'
                          }`}
                        >
                          {cell}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : null}

          {section.callout ? (
            <div className="mt-6 rounded-2xl border border-[#d9c9a9] bg-[#f5eddf] p-4 text-sm leading-7 text-[#514332]">
              <p className="mb-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#7b6548]">
                Evidence note
              </p>
              {section.callout}
            </div>
          ) : null}
        </div>
      </div>
    </section>
  );
}

export function CaseStudyAside({ children }: { children: ReactNode }) {
  return <>{children}</>;
}
