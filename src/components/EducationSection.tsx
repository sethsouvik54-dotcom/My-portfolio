import { ArrowUpRight } from 'lucide-react';
import { ACHIEVEMENTS, COURSES, EDUCATION } from '../data/portfolio';

export function EducationSection() {
  return (
    <section
      id="education"
      className="border-b border-slate-200 bg-slate-50 dark:border-slate-800 dark:bg-slate-900/50"
    >
      <div className="mx-auto max-w-6xl px-6 py-16 sm:py-20">
        <div className="max-w-2xl">
          <p className="text-base font-medium text-blue-600 dark:text-blue-400">
            03. Academic Background
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
            Education, Achievements & Coursework
          </h2>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left column: Education timeline */}
          <div className="lg:col-span-7">
            <h3 className="font-display text-xl font-semibold text-slate-900 dark:text-white">
              Education
            </h3>
            <div className="mt-5 space-y-4">
              {EDUCATION.map((item) => (
                <div
                  key={item.id}
                  className="rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900"
                >
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h4 className="font-display text-lg font-semibold text-slate-900 dark:text-white">
                      {item.degree}
                    </h4>
                    <span className="font-mono text-sm text-slate-500 dark:text-slate-400 tabular-nums">
                      {item.period}
                    </span>
                  </div>
                  <p className="mt-2 text-base text-slate-600 dark:text-slate-300">
                    {item.institution}
                  </p>
                  <p className="mt-3 text-base font-medium text-blue-600 dark:text-blue-400 tabular-nums">
                    {item.result}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Right column: Achievements & External Certifications */}
          <div className="space-y-8 lg:col-span-5">
            <div>
              <h3 className="font-display text-xl font-semibold text-slate-900 dark:text-white">
                Academic Achievements
              </h3>
              <div className="mt-5 rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
                <ul className="space-y-3.5 text-base leading-relaxed text-slate-600 dark:text-slate-300">
                  {ACHIEVEMENTS.map((achievement) => (
                    <li key={achievement} className="flex items-start gap-3">
                      <span
                        aria-hidden="true"
                        className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-600 dark:bg-blue-400"
                      />
                      <span>{achievement}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div>
              <h3 className="font-display text-xl font-semibold text-slate-900 dark:text-white">
                External Courses & Certifications
              </h3>
              <div className="mt-5 space-y-4">
                {COURSES.map((course) => (
                  <div
                    key={course.provider}
                    className="rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900"
                  >
                    <p className="text-sm font-medium text-blue-600 dark:text-blue-400">
                      {course.provider}
                    </p>
                    <h4 className="mt-1 font-display text-lg font-semibold text-slate-900 dark:text-white">
                      {course.title}
                    </h4>
                    <p className="mt-2 text-base text-slate-600 dark:text-slate-300">
                      {course.detail}
                    </p>
                    <a
                      href={course.linkUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-slate-900 transition-colors hover:text-blue-600 dark:text-slate-100 dark:hover:text-blue-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 rounded-sm"
                    >
                      <span>{course.linkLabel}</span>
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </a>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
