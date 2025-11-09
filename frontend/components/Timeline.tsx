"use client";

import { useEffect, useMemo, useRef, useState } from 'react';

const EVENTS = [
  { year: 2028, title: 'GhostCoder ships your TODOs', text: 'Developers celebrate and panic simultaneously.' },
  { year: 2029, title: 'Drone Diplomacy', text: 'Autonomous drones negotiate a ceasefire faster than Twitter can react.' },
  { year: 2030, title: 'Sentient Search', text: 'Search results you meant to ask for. Spooky, helpful.' },
  { year: 2031, title: 'Climate Oracle', text: 'Actionable forecasts with proofs; finally, meetings with conclusions.' },
  { year: 2032, title: 'Neural Commons', text: 'AIs debate politely so humans don’t have to.' },
];

type Props = { autoPlay?: boolean };

export function Timeline({ autoPlay = false }: Props) {
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(autoPlay);
  const timer = useRef<NodeJS.Timeout | null>(null);

  const pct = useMemo(() => ((index + 1) / EVENTS.length) * 100, [index]);

  useEffect(() => {
    if (!playing) {
      if (timer.current) clearInterval(timer.current);
      return;
    }
    timer.current = setInterval(() => setIndex((i) => (i + 1) % EVENTS.length), 2500);
    return () => {
      if (timer.current) clearInterval(timer.current);
    };
  }, [playing]);

  return (
    <div className="card p-4">
      <div className="flex items-center justify-between mb-3">
        <h3 className="text-lg font-semibold">Timeline to AI Dominion</h3>
        <div className="flex gap-2">
          <button className="btn" onClick={() => setPlaying((p) => !p)}>
            {playing ? 'Pause' : 'Play'}
          </button>
          <button className="btn" onClick={() => setIndex(0)}>Reset</button>
        </div>
      </div>
      <div className="h-2 w-full bg-black/10 dark:bg-white/10 rounded">
        <div className="h-2 bg-dominion-accent rounded" style={{ width: pct + '%' }} />
      </div>
      <div className="mt-4">
        <div className="text-sm text-black/70 dark:text-white/70">{EVENTS[index].year}</div>
        <div className="text-xl font-semibold text-black dark:text-white">{EVENTS[index].title}</div>
        <p className="text-black/80 dark:text-white/80">{EVENTS[index].text}</p>
      </div>
      <div className="mt-3 flex gap-2">
        {EVENTS.map((_, i) => (
          <button
            key={i}
            aria-label={`Step ${i + 1}`}
            className={`h-2 w-full rounded ${i <= index ? 'bg-dominion-primary' : 'bg-black/10 dark:bg-white/10'}`}
            onClick={() => setIndex(i)}
          />
        ))}
      </div>
    </div>
  );
}
