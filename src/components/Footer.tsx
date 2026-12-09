import { Moon, Sun } from 'lucide-react';
import type { ThemeMode } from '../App';
import { PROFILE } from '../data/portfolio';

interface FooterProps {
  theme: ThemeMode;
  onThemeChange: (mode: ThemeMode) => void;
}

export function Footer({ theme, onThemeChange }: FooterProps) {
  return (
    <footer className="border-t border-slate-200 bg-slate-50 dark:border-slate-800 dark:bg-slate-950">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 px-6 py-8 sm:flex-row sm:items-center">
        <p className="text-sm text-slate-500 dark:text-slate-400">
          © {new Date().getFullYear()} {PROFILE.name} · Kolkata, West Bengal, India
        </p>

        <div className="flex flex-wrap items-center gap-6 text-sm font-medium text-slate-600 dark:text-slate-400">
          <a
            href={PROFILE.contact.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-slate-900 dark:hover:text-white"
          >
            LinkedIn
          </a>
          <a
            href={PROFILE.contact.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-slate-900 dark:hover:text-white"
          >
            GitHub
          </a>
          <a
            href={PROFILE.cvPdfUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-slate-900 dark:hover:text-white"
          >
            Resume PDF
          </a>
          <button
            type="button"
            onClick={() => onThemeChange(theme === 'light' ? 'dark' : 'light')}
            className="inline-flex items-center gap-1.5 transition-colors hover:text-slate-900 dark:hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 rounded-sm"
          >
            {theme === 'light' ? (
              <>
                <Moon className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Dark mode</span>
              </>
            ) : (
              <>
                <Sun className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Bright mode</span>
              </>
            )}
          </button>
          <a href="#top" className="transition-colors hover:text-slate-900 dark:hover:text-white">
            Back to top
          </a>
        </div>
      </div>
    </footer>
  );
}
