"use client";

import { useFavorites } from './FavoritesProvider';
import type { Project } from '../lib/api';

export function ProjectCard({ p }: { p: Project }) {
  const { toggle, isFav } = useFavorites();
  return (
    <div className="card p-3 flex flex-col">
      <div className="relative w-full h-40 overflow-hidden rounded-md">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={p.imageUrl} alt={p.title} className="object-cover w-full h-full" />
      </div>
      <div className="mt-3 flex-1">
        <div className="flex items-center justify-between gap-2">
          <h3 className="font-semibold">{p.title}</h3>
          <span className="text-xs bg-black/10 dark:bg-white/10 px-2 py-0.5 rounded-full">{p.year}</span>
        </div>
        <div className="text-sm text-black/70 dark:text-white/70">{p.category} • Impact {p.impact}/10</div>
        <p className="mt-2 text-black/80 dark:text-white/80 text-sm">{p.description}</p>
      </div>
      <div className="mt-3 flex justify-between items-center">
        <button
          className={`btn ${isFav(p.id) ? 'bg-dominion-accent' : ''}`}
          onClick={() => toggle(p.id)}
          aria-pressed={isFav(p.id)}
        >
          {isFav(p.id) ? '★ Favorited' : '☆ Favorite'}
        </button>
        <span className="text-xs text-black/60 dark:text-white/60">ID #{p.id}</span>
      </div>
    </div>
  );
}
