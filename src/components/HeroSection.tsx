import { ArrowDownRight, FileText, Moon, Sun } from 'lucide-react';
import { useState } from 'react';
import type { ThemeMode } from '../App';
import { ACADEMIC_HIGHLIGHTS, PROFILE } from '../data/portfolio';

interface HeroSectionProps {
  theme: ThemeMode;
  onThemeChange: (mode: ThemeMode) => void;
}

export function HeroSection({ theme, onThemeChange }: HeroSectionProps) {
  const [imageFailed, setImageFailed] = useState(false);

  return (
    <section id="about" className="border-b border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-950">
      <div className="mx-auto max-w-6xl px-6 py-12 sm:py-18">
        {/* Top utility row inside Hero: Light/Dark theme switch */}
        <div className="mb-6 flex items-center justify-end">
          <div
            role="group"
            aria-label="Color theme mode"
            className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-slate-100 p-1 dark:border-slate-800 dark:bg-slate-900"
          >
            <button
              type="button"
              onClick={() => onThemeChange('light')}
              aria-pressed={theme === 'light'}
              className={`inline-flex items-center gap-1.5 rounded-md px-3.5 py-1.5 text-sm font-medium whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 ${
                theme === 'light'
                  ? 'bg-white text-slate-900 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white'
              }`}
            >
              <Sun className="h-4 w-4" aria-hidden="true" />
              <span>Bright</span>
            </button>
            <button
              type="button"
              onClick={() => onThemeChange('dark')}
              aria-pressed={theme === 'dark'}
              className={`inline-flex items-center gap-1.5 rounded-md px-3.5 py-1.5 text-sm font-medium whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 ${
                theme === 'dark'
                  ? 'bg-slate-800 text-white shadow-xs'
                  : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white'
              }`}
            >
              <Moon className="h-4 w-4" aria-hidden="true" />
              <span>Dark</span>
            </button>
          </div>
        </div>

        {/* Two-column editorial hero split */}
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left column: Typographic hierarchy */}
          <div className="flex flex-col justify-between lg:col-span-7">
            <div>
              <h1 className="font-display text-5xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-6xl lg:text-[4rem] lg:leading-[1.06]">
                {PROFILE.name}
              </h1>
              <p className="mt-4 font-display text-xl font-medium text-slate-700 dark:text-slate-200 sm:text-2xl">
                {PROFILE.headline}
              </p>
              <p className="mt-6 max-w-2xl text-lg leading-relaxed text-slate-600 dark:text-slate-300 dark:tracking-[0.005em]">
                {PROFILE.summary}
              </p>
            </div>

            <div className="mt-8 space-y-6">
              <div className="flex flex-wrap items-center gap-4">
                <a
                  href="#projects"
                  className="inline-flex items-center gap-2 rounded-lg bg-slate-900 px-6 py-3.5 text-base font-semibold text-white whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-blue-600 dark:bg-blue-600 dark:hover:bg-blue-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-slate-950"
                >
                  <span>Explore Projects</span>
                  <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
                </a>
                <a
                  href={PROFILE.cvPdfUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-5 py-3.5 text-base font-medium text-slate-700 whitespace-nowrap shrink-0 transition-colors duration-150 hover:border-slate-300 hover:bg-slate-50 hover:text-slate-900 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200 dark:hover:border-slate-700 dark:hover:bg-slate-800 dark:hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-slate-950"
                >
                  <FileText className="h-4 w-4 text-slate-500 dark:text-slate-400" aria-hidden="true" />
                  <span>View Resume (PDF)</span>
                </a>
              </div>

              <p className="text-base text-slate-500 dark:text-slate-400">
                {PROFILE.internshipAvailability}
              </p>
            </div>
          </div>

          {/* Right column: Portrait container */}
          <div className="flex flex-col lg:col-span-5">
            <div className="relative flex-1 overflow-hidden rounded-2xl border border-slate-200 bg-slate-100 dark:border-slate-800 dark:bg-slate-900 min-h-[340px] sm:min-h-[400px] lg:min-h-0">
              {!imageFailed ? (
                <img
                  src={PROFILE.photoUrl}
                  alt="Portrait of Souvik Seth, B.Tech Computer Science and Engineering (IoT) student"
                  referrerPolicy="no-referrer"
                  onError={() => setImageFailed(true)}
                  className="h-full w-full object-cover object-top"
                />
              ) : (
                <div className="flex h-full min-h-[340px] w-full flex-col items-center justify-center bg-slate-100 p-8 text-center dark:bg-slate-900">
                  <span className="font-display text-5xl font-bold tracking-tight text-slate-400 dark:text-slate-600">
                    SS
                  </span>
                  <span className="mt-2 text-base text-slate-500 dark:text-slate-400">
                    {PROFILE.name}
                  </span>
                </div>
              )}
              <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950/80 via-slate-950/30 to-transparent p-5">
                <p className="text-base font-medium text-white">Souvik Seth</p>
                <p className="text-sm text-slate-200">
                  IEM Newtown · School of UEM, Kolkata
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Full-width 4-column academic metrics strip below hero split */}
        <div className="mt-12 grid grid-cols-2 gap-4 border-t border-slate-200 pt-10 dark:border-slate-800 lg:grid-cols-4 lg:gap-8">
          {ACADEMIC_HIGHLIGHTS.map((item) => (
            <div key={item.label} className="space-y-1.5">
              <div className="flex items-baseline gap-2">
                <span className="font-mono text-3xl font-medium tracking-tight text-slate-900 dark:text-white tabular-nums sm:text-4xl">
                  {item.value}
                </span>
                <span className="text-sm font-medium text-blue-600 dark:text-blue-400">
                  {item.unit}
                </span>
              </div>
              <p className="text-base text-slate-600 dark:text-slate-400">{item.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
