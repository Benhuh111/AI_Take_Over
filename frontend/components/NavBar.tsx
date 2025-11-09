"use client";

import Link from 'next/link';
import { ThemeToggle } from './ThemeToggle';
import { usePathname } from 'next/navigation';
import clsx from 'clsx';

export function NavBar() {
  const pathname = usePathname();

  const link = (href: string, label: string) => (
    <Link
      href={href}
      className={clsx(
        'px-3 py-2 rounded-md transition-colors focus:outline-none focus:ring-2 focus:ring-indigo-400 dark:focus:ring-dominion-accent',
        'hover:bg-black/5 dark:hover:bg-white/5',
        pathname === href && 'bg-black/10 dark:bg-white/10'
      )}
    >
      {label}
    </Link>
  );

  return (
    <header className="border-b border-black/10 bg-white/80 dark:border-white/10 dark:bg-black/20 backdrop-blur sticky top-0 z-50">
      <div className="container flex items-center justify-between py-3">
        <Link href="/" className="font-semibold tracking-wide">
          <span className="text-dominion-accent">AI</span> Dominion
        </Link>
        <nav className="flex items-center gap-1">
          {link('/', 'Home')}
          {link('/projects', 'Projects')}
          {link('/plan', 'Plan')}
        </nav>
        <div className="flex items-center gap-2">
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}
