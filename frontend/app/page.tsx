import Image from 'next/image';
import { Timeline } from '../components/Timeline';
import Link from 'next/link';

export default function HomePage() {
  return (
    <div className="space-y-8">
      {/* Hero */}
      <section className="grid md:grid-cols-2 gap-6 items-center">
        <div className="space-y-4">
          <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight">
            Welcome to <span className="text-dominion-accent">AI Dominion</span>
          </h1>
          <p className="text-black/80 dark:text-white/80 text-lg">
            A playful, satirical portfolio about a future where AI runs the boring stuff, and humans
            finally get meetings with conclusions.
          </p>
          <p className="text-sm text-black/70 dark:text-white/70">
            Theme: The Future — my personal take on "AI takes over the world" and what I want to build in that future.
          </p>
          <div className="flex gap-3">
            <Link href="/projects" className="btn">Explore Projects</Link>
            <Link href="/plan" className="btn bg-dominion-accent">My Survival Plan</Link>
          </div>
        </div>
        <div className="card p-4">
          <Timeline autoPlay />
        </div>
      </section>

      {/* Features */}
      <section className="grid md:grid-cols-3 gap-4">
        {[
          { title: 'Satirical Tone', text: 'Serious tech, unserious humans. Expect friendly sarcasm.' },
          { title: 'Interactive Gallery', text: 'Filter, sort, and favorite — because taste is computable.' },
          { title: 'Your Plan', text: 'Save your details to localStorage and impress future overlords.' },
        ].map((f) => (
          <div className="card p-4" key={f.title}>
            <div className="text-xl font-semibold">{f.title}</div>
            <p className="text-black/80 dark:text-white/80">{f.text}</p>
          </div>
        ))}
      </section>
    </div>
  );
}
