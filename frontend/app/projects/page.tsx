"use client";

import { useEffect, useMemo, useState } from 'react';
import { fetchProjects } from '../../lib/api';
import { ProjectCard } from '../../components/ProjectCard';
import type { Project } from '../../lib/api';

const CATEGORIES = ['All', 'AI Research', 'Robotics', 'Ethics', 'Developer Tools', 'Sustainability'] as const;

type SortKey = 'year' | 'impact' | 'title';

export default function ProjectsPage() {
  const [all, setAll] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [query, setQuery] = useState('');
  const [cat, setCat] = useState<(typeof CATEGORIES)[number]>('All');
  const [sort, setSort] = useState<SortKey>('impact');

  useEffect(() => {
    (async () => {
      try {
        setLoading(true);
        const data = await fetchProjects();
        setAll(data);
      } catch (e) {
        setError('Failed to load projects. Is the backend running on 8080?');
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  const filtered = useMemo(() => {
    let list = all;
    if (cat !== 'All') list = list.filter((p) => p.category === cat);
    if (query) list = list.filter((p) =>
      p.title.toLowerCase().includes(query.toLowerCase()) ||
      p.description.toLowerCase().includes(query.toLowerCase())
    );
    list = [...list].sort((a, b) => {
      if (sort === 'title') return a.title.localeCompare(b.title);
      if (sort === 'impact') return b.impact - a.impact;
      return b.year - a.year; // year desc
    });
    return list;
  }, [all, cat, query, sort]);

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-end gap-3">
        <div className="flex-1">
          <label className="label">Search</label>
          <input
            className="input"
            placeholder="Find a project (e.g., drone, climate)"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </div>
        <div>
          <label className="label">Category</label>
          <select className="input" value={cat} onChange={(e) => setCat(e.target.value as any)}>
            {CATEGORIES.map((c) => (
              <option key={c} value={c}>{c}</option>
            ))}
          </select>
        </div>
        <div>
          <label className="label">Sort by</label>
          <select className="input" value={sort} onChange={(e) => setSort(e.target.value as SortKey)}>
            <option value="impact">Impact (desc)</option>
            <option value="year">Year (desc)</option>
            <option value="title">Title (A→Z)</option>
          </select>
        </div>
      </div>

      <div className="text-sm text-black/70 dark:text-white/70" aria-live="polite">
        {loading ? 'Loading…' : error ? (
          <span className="text-red-600 dark:text-red-400">{error}</span>
        ) : (
          <span>
            Showing <span className="text-black dark:text-white">{filtered.length}</span> of {all.length} projects
          </span>
        )}
      </div>

      {!loading && !error && filtered.length === 0 && (
        <div className="card p-4">
          <div className="text-black/80 dark:text-white/80">No projects match your filter. Try fewer constraints.</div>
        </div>
      )}

      <section aria-busy={loading} aria-label="Projects" className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {loading ? (
          Array.from({ length: 6 }).map((_, i) => (
            <div key={i} className="card p-3 animate-pulse">
              <div className="w-full h-40 bg-black/10 dark:bg-white/10 rounded-md" />
              <div className="mt-3 space-y-2">
                <div className="h-4 w-2/3 bg-black/10 dark:bg-white/10 rounded" />
                <div className="h-3 w-1/2 bg-black/10 dark:bg-white/10 rounded" />
                <div className="h-16 w-full bg-black/10 dark:bg-white/10 rounded" />
              </div>
              <div className="mt-3 flex justify-between items-center">
                <div className="h-9 w-24 bg-black/10 dark:bg-white/10 rounded" />
                <div className="h-3 w-10 bg-black/10 dark:bg-white/10 rounded" />
              </div>
            </div>
          ))
        ) : (
          filtered.map((p) => <ProjectCard p={p} key={p.id} />)
        )}
      </section>
    </div>
  );
}
