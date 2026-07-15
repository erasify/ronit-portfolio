import logo from "../assets/logo.png";
import ThemeToggle from "./ThemeToggle";

const links = [
  { label: "About", href: "#about" },
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Contact", href: "#contact" },
];

export default function Nav() {
  return (
    <header className="sticky top-0 z-40 border-b border-paper-line bg-paper/90 backdrop-blur dark:border-paper/10 dark:bg-ink/90">
      <nav className="max-w-6xl mx-auto flex items-center justify-between px-6 py-4">
        <a href="#top" className="flex items-center gap-2.5 font-display font-semibold text-ink text-lg tracking-tight dark:text-paper">
          <span className="flex items-center justify-center w-7 h-7 rounded-md bg-white p-1">
            <img src={logo} alt="" className="w-full h-full object-contain" aria-hidden="true" />
          </span>
          Ronit Rai
          <span className="text-data">.</span>
        </a>
        <ul className="hidden md:flex items-center gap-8 font-mono text-sm text-ink-soft dark:text-paper/70">
          {links.map((l) => (
            <li key={l.href}>
              <a href={l.href} className="hover:text-ink transition-colors dark:hover:text-paper">
                {l.label}
              </a>
            </li>
          ))}
        </ul>
        <div className="flex items-center gap-3">
          <ThemeToggle />
          <a
            href="#contact"
            className="hidden sm:inline-flex items-center rounded-md bg-ink text-paper px-4 py-2 text-sm font-medium hover:bg-signal transition-colors dark:bg-paper dark:text-ink dark:hover:bg-signal dark:hover:text-ink"
          >
            Let's talk
          </a>
        </div>
      </nav>
    </header>
  );
}
