import { GITHUB_URL } from "../siteConfig";

const projects = [
  {
    name: "asl-recognition-model",
    description:
      "End-to-end ML model for real-time American Sign Language gesture classification — data preprocessing, feature extraction, and model evaluation pipeline built from scratch.",
    tags: ["Python", "scikit-learn", "Computer Vision", "ML"],
  },
  {
    name: "house-price-prediction",
    description:
      "Regression model integrated into a Flask web interface, connecting a frontend input form to a backend inference pipeline for real-time predictions.",
    tags: ["Python", "Flask", "scikit-learn", "HTML/CSS"],
  },
  {
    name: "space-shooting-game",
    description:
      "2D game with player controls, collision detection, enemy mechanics, and scoring — built with object-oriented design principles throughout.",
    tags: ["C++", "OOP"],
  },
];

export default function Projects() {
  return (
    <section id="projects" className="border-b border-paper-line bg-ink/[0.02] dark:border-paper/10 dark:bg-white/[0.02]">
      <div className="max-w-6xl mx-auto px-6 py-24">
        <p className="font-mono text-sm text-data mb-5 tracking-wide">
          // projects
        </p>
        <h2 className="font-display text-3xl sm:text-4xl font-semibold text-ink tracking-tight mb-12 max-w-lg dark:text-paper">
          Things I've shipped, end to end.
        </h2>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((p) => (
            <a
              key={p.name}
              href={GITHUB_URL}
              target="_blank"
              rel="noreferrer"
              className="group flex flex-col bg-paper border border-paper-line rounded-lg overflow-hidden hover:border-data transition-colors dark:bg-white/[0.03] dark:border-paper/15"
            >
              <div className="flex items-center gap-2 px-4 py-3 border-b border-paper-line bg-white/60 dark:border-paper/10 dark:bg-white/[0.03]">
                <span className="w-2.5 h-2.5 rounded-full bg-signal" />
                <span className="w-2.5 h-2.5 rounded-full bg-data" />
                <span className="w-2.5 h-2.5 rounded-full bg-paper-line dark:bg-paper/20" />
                <span className="ml-2 font-mono text-xs text-ink-soft truncate dark:text-paper/60">
                  {p.name}
                </span>
              </div>

              <div className="flex-1 flex flex-col p-5">
                <p className="text-sm text-ink-soft leading-relaxed flex-1 dark:text-paper/70">
                  {p.description}
                </p>

                <div className="mt-5 flex flex-wrap gap-2">
                  {p.tags.map((tag) => (
                    <span
                      key={tag}
                      className="font-mono text-[11px] text-ink-soft border border-paper-line rounded px-2 py-0.5 dark:text-paper/60 dark:border-paper/15"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <span className="mt-5 inline-flex items-center gap-1 font-mono text-xs text-data group-hover:text-signal transition-colors">
                  view on GitHub
                  <span className="transition-transform group-hover:translate-x-0.5">
                    ↗
                  </span>
                </span>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}