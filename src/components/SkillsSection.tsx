import { SKILL_GROUPS } from '../data/portfolio';

export function SkillsSection() {
  return (
    <section
      id="skills"
      className="border-b border-slate-200 bg-slate-50 dark:border-slate-800 dark:bg-slate-900/50"
    >
      <div className="mx-auto max-w-6xl px-6 py-16 sm:py-20">
        <div className="max-w-2xl">
          <p className="text-base font-medium text-blue-600 dark:text-blue-400">
            01. Technical Capabilities
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
            Core Engineering & Software Skills
          </h2>
          <p className="mt-3 text-lg text-slate-600 dark:text-slate-300">
            Foundations spanning low-level programming, microcontroller prototyping, circuit
            simulation, and AI-assisted development workflows.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {SKILL_GROUPS.map((group, index) => {
            const isLastWide = index === SKILL_GROUPS.length - 1;
            return (
              <div
                key={group.id}
                className={`flex min-w-0 flex-col justify-between rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900 ${
                  isLastWide ? 'md:col-span-2 lg:col-span-2' : ''
                }`}
              >
                <div className="min-w-0">
                  <div className="flex items-start justify-between gap-4">
                    <h3 className="font-display text-lg font-semibold text-slate-900 dark:text-white">
                      {group.category}
                    </h3>
                    <span className="font-mono text-sm text-slate-400 dark:text-slate-500 tabular-nums shrink-0">
                      0{index + 1}
                    </span>
                  </div>
                  <p className="mt-2.5 text-base leading-relaxed text-slate-600 dark:text-slate-300">
                    {group.description}
                  </p>
                </div>

                <div className="mt-6 border-t border-slate-100 pt-4 dark:border-slate-800">
                  <ul className="flex flex-wrap items-center gap-x-2.5 gap-y-1.5 text-base font-medium text-slate-900 dark:text-slate-100">
                    {group.items.map((item, itemIdx) => (
                      <li key={item} className="inline-flex items-center gap-2.5">
                        <span>{item}</span>
                        {itemIdx < group.items.length - 1 && (
                          <span
                            aria-hidden="true"
                            className="text-slate-300 dark:text-slate-600"
                          >
                            ·
                          </span>
                        )}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
