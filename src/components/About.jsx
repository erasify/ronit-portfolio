import profileImg from "../assets/profile.png";

const skillGroups = [
  {
    category: "languages",
    items: ["python", "sql", "javascript", "java"],
  },
  {
    category: "ml_and_data",
    items: [
      "machine-learning",
      "etl-pipelines",
      "data-analysis",
      "statistical-modelling",
      "computer-vision",
      "ocr",
    ],
  },
  {
    category: "web_and_apis",
    items: ["react.js", "node.js", "flask", "html-css", "rest-apis"],
  },
  {
    category: "databases",
    items: ["mysql", "mongodb"],
  },
  {
    category: "tools",
    items: ["git", "github", "linux", "vs-code", "postman", "lookml"],
  },
];

export default function About() {
  return (
    <section id="about" className="border-b border-paper-line dark:border-paper/10">
      <div className="max-w-6xl mx-auto px-6 py-24 grid lg:grid-cols-[220px_1fr_1fr] gap-12 lg:gap-10 items-start">
        {/* Portrait, framed like a scan/viewfinder to match the terminal aesthetic */}
        <div className="flex lg:block justify-center">
          <div className="relative w-[200px] shrink-0">
            {/* soft pulsing glow, sits behind everything */}
            <div
              className="absolute -inset-3 -z-10 rounded-full bg-data/30 blur-xl motion-safe:animate-[glow-pulse_3.5s_ease-in-out_infinite] dark:bg-data/25"
              aria-hidden="true"
            />
            {/* slow-rotating dashed ring */}
            <svg
              viewBox="0 0 100 100"
              className="absolute -inset-4 w-[calc(100%+2rem)] h-[calc(100%+2rem)] motion-safe:animate-[ring-spin_14s_linear_infinite]"
              aria-hidden="true"
            >
              <defs>
                <linearGradient id="ringGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#2F9E96" />
                  <stop offset="100%" stopColor="#E8963C" />
                </linearGradient>
              </defs>
              <circle
                cx="50"
                cy="50"
                r="47"
                fill="none"
                stroke="url(#ringGradient)"
                strokeWidth="1.2"
                strokeDasharray="5 9"
                strokeLinecap="round"
                opacity="0.8"
              />
            </svg>

            <div className="absolute -top-2 -left-2 w-6 h-6 border-t-2 border-l-2 border-data" />
            <div className="absolute -top-2 -right-2 w-6 h-6 border-t-2 border-r-2 border-data" />
            <div className="absolute -bottom-2 -left-2 w-6 h-6 border-b-2 border-l-2 border-data" />
            <div className="absolute -bottom-2 -right-2 w-6 h-6 border-b-2 border-r-2 border-data" />
            <div className="relative bg-white/60 border border-paper-line rounded-sm overflow-hidden dark:border-paper/15 dark:bg-white/5">
              <img
                src={profileImg}
                alt="Ronit Rai"
                className="w-full h-auto object-cover"
              />
            </div>
            <p className="mt-3 font-mono text-[11px] text-ink-soft text-center dark:text-paper/50">
              ronit_rai<span className="text-data">.png</span>
            </p>
          </div>
        </div>

        {/* Profile, styled as a code comment block */}
        <div>
          <p className="font-mono text-sm text-data mb-5 tracking-wide">
            // about
          </p>

          <h2 className="font-display text-3xl sm:text-4xl font-semibold text-ink tracking-tight mb-8 dark:text-paper">
            From notebook to production.
          </h2>

          <div className="font-mono text-sm leading-relaxed text-ink-soft dark:text-paper/70 space-y-4 border-l-2 border-paper-line pl-6 dark:border-paper/15">
            <p>
              <span className="text-data">/**</span>
            </p>
            <p>
              <span className="text-data">*</span> Penultimate-year Computer
              Science student with hands-on experience in Python, SQL,
              machine learning, and full-stack web development.
            </p>
            <p>
              <span className="text-data">*</span> Built and deployed
              production ML models, data pipelines, and automation tools.
            </p>
            <p>
              <span className="text-data">*</span> Strong foundation in
              statistics, algorithms, and data-driven problem solving.
            </p>
            <p>
              <span className="text-data">*</span> Focused on product
              analytics, data science, and turning complex data into
              actionable insight.
            </p>
            <p>
              <span className="text-data">*/</span>
            </p>
          </div>

          <div className="mt-10 flex items-center gap-3 font-mono text-sm text-ink-soft dark:text-paper/70">
            <span className="w-2 h-2 rounded-full bg-data" />
            Currently based in Karachi, Pakistan — open to remote & on-site
            roles
          </div>
        </div>

        {/* Skills, styled as a dependency manifest */}
        <div className="bg-ink rounded-lg p-6 sm:p-8 font-mono text-sm overflow-x-auto dark:border dark:border-paper/15 dark:bg-white/[0.04]">
          <p className="text-ink-soft mb-1">
            <span className="text-signal">$</span> cat skills.manifest
          </p>
          <div className="mt-5 space-y-6">
            {skillGroups.map((group) => (
              <div key={group.category}>
                <p className="text-data mb-2"># {group.category}</p>
                <ul className="space-y-1">
                  {group.items.map((item) => (
                    <li key={item} className="text-paper/90 pl-4">
                      <span className="text-paper/40">-</span> {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <p className="text-ink-soft mt-6 pt-4 border-t border-paper/10">
            <span className="text-signal">✓</span> resolved {skillGroups.reduce((n, g) => n + g.items.length, 0)} skills
          </p>
        </div>
      </div>
    </section>
  );
}