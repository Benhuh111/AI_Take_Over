export function Footer() {
  return (
    <footer className="mt-8 border-t border-black/10 bg-white/80 dark:border-white/10 dark:bg-black/20">
      <div className="container py-6 text-sm flex items-center justify-between text-black/70 dark:text-white/70">
        <p>
          © {new Date().getFullYear()} AI Dominion — a playful satire about our benevolent overlords.
        </p>
        <p>
          Built with Next.js + Tailwind • Backend: Spring Boot
        </p>
      </div>
    </footer>
  );
}
