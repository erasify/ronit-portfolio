import PipelineDiagram from "./PipelineDiagram";

export default function Hero() {
  return (
    <section
      id="top"
      className="relative bg-grid dark:bg-grid-dark bg-[length:28px_28px] border-b border-paper-line dark:border-paper/10"
    >
      <div className="max-w-6xl mx-auto px-6 pt-20 pb-24 grid lg:grid-cols-[1.1fr_1fr] gap-16 items-center">
        <div>
          <p className="font-mono text-sm text-data mb-5 tracking-wide">
            BS Computer Science &apos;27 · Sukkur IBA University · Karachi, Pakistan
          </p>

          <h1 className="font-display text-4xl sm:text-5xl lg:text-[3.4rem] leading-[1.08] font-semibold text-ink tracking-tight dark:text-paper">
            I turn raw data into
            <br />
            <span className="text-data">shipped</span> products.
          </h1>

          <p className="mt-6 text-lg text-ink-soft max-w-lg leading-relaxed dark:text-paper/70">
            Penultimate-year CS student who builds the full path from messy
            data to working software — ML models, ETL pipelines, and the
            full-stack apps that put them in front of real users.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-4">
            <a
              href="#projects"
              className="inline-flex items-center rounded-md bg-ink text-paper px-5 py-3 text-sm font-medium hover:bg-signal transition-colors dark:bg-paper dark:text-ink dark:hover:bg-signal"
            >
              View projects
            </a>
            <a
              href="#contact"
              className="inline-flex items-center rounded-md border border-ink/20 px-5 py-3 text-sm font-medium text-ink hover:border-ink hover:bg-ink hover:text-paper transition-colors dark:border-paper/25 dark:text-paper dark:hover:border-paper dark:hover:bg-paper dark:hover:text-ink"
            >
              Get in touch
            </a>
          </div>

          <dl className="mt-12 grid grid-cols-3 gap-6 max-w-md font-mono">
            <div>
              <dt className="text-2xl font-semibold text-ink dark:text-paper">3</dt>
              <dd className="text-xs text-ink-soft mt-1 dark:text-paper/60">
                client products shipped
              </dd>
            </div>
            <div>
              <dt className="text-2xl font-semibold text-ink dark:text-paper">~30%</dt>
              <dd className="text-xs text-ink-soft mt-1 dark:text-paper/60">
                less manual reporting time
              </dd>
            </div>
            <div>
              <dt className="text-2xl font-semibold text-ink dark:text-paper">2027</dt>
              <dd className="text-xs text-ink-soft mt-1 dark:text-paper/60">
                graduating, Sukkur IBA
              </dd>
            </div>
          </dl>
        </div>

        <PipelineDiagram />
      </div>

      {/* focus strip */}
      <div className="border-t border-paper-line bg-ink/[0.02] dark:border-paper/10 dark:bg-white/[0.02]">
        <div className="max-w-6xl mx-auto px-6 py-5 flex flex-wrap gap-x-8 gap-y-2 font-mono text-xs text-ink-soft dark:text-paper/60">
          {[
            "Python (pandas, scikit-learn)",
            "SQL",
            "Machine Learning",
            "Computer Vision",
            "React.js / Node.js",
            "Flask",
            "REST APIs",
            "MySQL / MongoDB",
          ].map((skill) => (
            <span key={skill} className="whitespace-nowrap before:content-['▸'] before:mr-2 before:text-data">
              {skill}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
