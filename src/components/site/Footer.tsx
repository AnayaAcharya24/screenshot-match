import { Link } from "@tanstack/react-router";
import { Wordmark } from "./Wordmark";
import { NAV } from "./Header";

export function Footer() {
  return (
    <footer className="bg-ink text-ink-foreground">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-14 sm:px-8 md:grid-cols-[1.4fr_1fr]">
        <div>
          <Wordmark invert className="text-4xl" />
          <p className="mt-4 max-w-sm text-sm text-ink-foreground/70">
            A one-month application-building challenge where students turn imagination into functional technology products.
          </p>
          <p className="mt-6 font-hand text-2xl text-purple-soft">Idea → Application → Impact → Recognition</p>
        </div>
        <nav aria-label="Footer">
          <ul className="grid grid-cols-2 gap-x-6 gap-y-2 text-sm">
            <li><Link to="/register" className="text-ink-foreground/80 hover:text-ink-foreground">Register</Link></li>
            {NAV.map((n) => (
              <li key={n.to}><Link to={n.to} className="text-ink-foreground/80 hover:text-ink-foreground">{n.label}</Link></li>
            ))}
            <li><Link to="/privacy" className="text-ink-foreground/80 hover:text-ink-foreground">Privacy</Link></li>
          </ul>
        </nav>
      </div>
      <div className="border-t border-ink-foreground/10">
        <p className="mx-auto max-w-7xl px-5 py-5 eyebrow text-ink-foreground/50 sm:px-8">© Appathon · Built by students, for impact</p>
      </div>
    </footer>
  );
}
