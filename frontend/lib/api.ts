export const API_BASE = process.env.NEXT_PUBLIC_API_BASE || 'http://localhost:8080';

export type Project = {
  id: number;
  title: string;
  category: string;
  year: number;
  impact: number;
  description: string;
  imageUrl: string;
};

export async function fetchProjects(): Promise<Project[]> {
  const res = await fetch(`${API_BASE}/api/projects`, { next: { revalidate: 0 } });
  if (!res.ok) throw new Error('Failed to fetch projects');
  return res.json();
}

export type Feedback = {
  id?: number;
  name: string;
  email: string;
  message: string;
};

export async function sendFeedback(data: Feedback): Promise<Feedback> {
  const res = await fetch(`${API_BASE}/api/feedback`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });
  if (!res.ok) throw new Error('Failed to send feedback');
  return res.json();
}
