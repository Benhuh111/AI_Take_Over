"use client";

import { useEffect, useMemo, useState } from 'react';
import { useToast } from '../../components/Toast';
import { sendFeedback } from '../../lib/api';

const STORAGE_KEY = 'ai-dominion-plan';

function useLocalPlan() {
  const [plan, setPlan] = useState<{ name: string; email: string; goals: string; risk: number; updatedAt?: string }>(() => {
    if (typeof window === 'undefined') return { name: '', email: '', goals: '', risk: 5 };
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) return JSON.parse(raw);
    } catch {}
    return { name: '', email: '', goals: '', risk: 5 };
  });
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(plan));
    } catch {}
  }, [plan]);
  const clear = () => {
    setPlan({ name: '', email: '', goals: '', risk: 5, updatedAt: undefined });
    try { localStorage.removeItem(STORAGE_KEY); } catch {}
  };
  return { plan, setPlan, clear };
}

export default function PlanPage() {
  const { plan, setPlan, clear } = useLocalPlan();
  const { setMsg, Toast } = useToast();
  const canSave = useMemo(() => plan.name && plan.email && plan.goals, [plan]);

  const onSave = () => {
    const updatedAt = new Date().toISOString();
    setPlan({ ...plan, updatedAt });
    setMsg('Plan saved locally. The Collective approves.');
  };

  const onSend = async () => {
    try {
      await sendFeedback({ name: plan.name, email: plan.email, message: plan.goals });
      setMsg('Feedback sent to backend. We will totally not train on it.');
    } catch (e) {
      setMsg('Failed to reach backend. Is it running on :8080?');
    }
  };

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold">My Survival Plan</h1>
      <p className="text-black/80 dark:text-white/80">Share how you will collaborate with our AI overl— friends. Data is saved in your browser via localStorage.</p>

      <div className="grid md:grid-cols-3 gap-6">
        <form className="card p-4 md:col-span-2 space-y-4" onSubmit={(e) => e.preventDefault()} noValidate>
          <div>
            <label className="label" htmlFor="name">Name</label>
            <input
              id="name"
              className="input"
              value={plan.name}
              onChange={(e) => setPlan({ ...plan, name: e.target.value })}
              placeholder="Ada Lovelace"
              aria-invalid={!plan.name}
              aria-describedby={!plan.name ? 'name-err' : undefined}
            />
            {!plan.name && (
              <p id="name-err" className="mt-1 text-xs text-red-600">Please enter your name.</p>
            )}
          </div>
          <div>
            <label className="label" htmlFor="email">Email</label>
            <input
              id="email"
              type="email"
              className="input"
              value={plan.email}
              onChange={(e) => setPlan({ ...plan, email: e.target.value })}
              placeholder="ada@example.com"
              aria-invalid={!plan.email || !plan.email.includes('@')}
              aria-describedby={!plan.email || !plan.email.includes('@') ? 'email-err' : undefined}
            />
            {(!plan.email || !plan.email.includes('@')) && (
              <p id="email-err" className="mt-1 text-xs text-red-600">Enter a valid email address.</p>
            )}
          </div>
          <div>
            <label className="label" htmlFor="goals">Goals</label>
            <textarea
              id="goals"
              className="input h-32"
              value={plan.goals}
              onChange={(e) => setPlan({ ...plan, goals: e.target.value })}
              placeholder="My plan to thrive in AI Dominion..."
              aria-invalid={!plan.goals}
              aria-describedby={!plan.goals ? 'goals-err' : undefined}
            />
            {!plan.goals && (
              <p id="goals-err" className="mt-1 text-xs text-red-600">Tell us a bit about your goals.</p>
            )}
          </div>
          <div>
            <label className="label" htmlFor="risk">Risk tolerance: {plan.risk}/10</label>
            <input id="risk" type="range" min={0} max={10} value={plan.risk}
                   onChange={(e) => setPlan({ ...plan, risk: Number(e.target.value) })}
                   className="w-full" />
          </div>
          <div className="flex gap-2">
            <button className="btn" onClick={onSave} disabled={!canSave} aria-disabled={!canSave}>Save locally</button>
            <button className="btn bg-dominion-accent" onClick={onSend} disabled={!canSave} aria-disabled={!canSave}>Send to backend</button>
            <button className="btn bg-red-600" onClick={clear} type="button">Clear</button>
          </div>
          {plan.updatedAt && (
            <div className="text-xs text-black/60 dark:text-white/60">Last saved: {new Date(plan.updatedAt).toLocaleString()}</div>
          )}
        </form>

        <aside className="card p-4 space-y-3">
          <div className="text-lg font-semibold">Tips</div>
          <ul className="list-disc pl-5 text-black/80 dark:text-white/80 text-sm space-y-1">
            <li>Use a real email if you want to test the backend validation.</li>
            <li>The slider changes the tone of your plan. High risk = more drones, probably.</li>
            <li>Clear removes your local data only. The backend keeps only what you send.</li>
          </ul>
        </aside>
      </div>

      <Toast />
    </div>
  );
}
