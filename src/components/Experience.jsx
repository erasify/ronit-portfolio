const experience = {
  role: "Web Developer",
  company: "N2Five",
  location: "Dubai, UAE (Remote)",
  period: "Jan 2025 — Jun 2025",
  points: [
    "Built and maintained full-stack web features using React.js and Node.js for a Dubai-based startup, shipping production-ready code across 3 client products.",
    "Designed and integrated REST APIs connecting frontend dashboards to backend data pipelines, improving data visibility across operational funnels.",
    "Wrote SQL queries and Python scripts for ad-hoc data analysis and automated reporting workflows, reducing manual processing time by ~30%.",
    "Collaborated asynchronously with cross-functional teams across time zones, managing tasks and communicating key outcomes via weekly updates.",
  ],
};

const education = {
  degree: "BS Computer Science",
  school: "Sukkur IBA University",
  location: "Sukkur, Pakistan",
  period: "Aug 2023 — Aug 2027",
  points: [
    "Relevant coursework: Data Structures & Algorithms, Databases, Statistics, Software Engineering, Machine Learning.",
    "Penultimate year — graduating 2027.",
  ],
};

export default function Experience() {
  return (
    <section id="experience" className="border-b border-paper-line dark:border-paper/10">
      <div className="max-w-6xl mx-auto px-6 py-24">
        <p className="font-mono text-sm text-data mb-5 tracking-wide">
          // experience &amp; education
        </p>
        <h2 className="font-display text-3xl sm:text-4xl font-semibold text-ink tracking-tight mb-16 max-w-lg dark:text-paper">
          Where the work happened.
        </h2>

        <div className="relative pl-8 sm:pl-10">
          {/* timeline spine */}
          <div className="absolute left-[7px] sm:left-[9px] top-2 bottom-2 w-px bg-paper-line dark:bg-paper/15" />

          {/* experience entry */}
          <div className="relative pb-14">
            <span className="absolute -left-8 sm:-left-10 top-1.5 w-4 h-4 rounded-full bg-paper border-2 border-data dark:bg-ink" />
            <p className="font-mono text-xs text-data mb-2">
              {experience.period}
            </p>
            <h3 className="font-display text-xl font-semibold text-ink dark:text-paper">
              {experience.role} · {experience.company}
            </h3>
            <p className="font-mono text-xs text-ink-soft mt-1 mb-4 dark:text-paper/60">
              {experience.location}
            </p>
            <ul className="space-y-2">
              {experience.points.map((point) => (
                <li
                  key={point}
                  className="text-sm text-ink-soft leading-relaxed pl-4 relative before:content-['▸'] before:absolute before:left-0 before:text-data dark:text-paper/70"
                >
                  {point}
                </li>
              ))}
            </ul>
          </div>

          {/* education entry */}
          <div className="relative">
            <span className="absolute -left-8 sm:-left-10 top-1.5 w-4 h-4 rounded-full bg-paper border-2 border-signal dark:bg-ink" />
            <p className="font-mono text-xs text-signal mb-2">
              {education.period}
            </p>
            <h3 className="font-display text-xl font-semibold text-ink dark:text-paper">
              {education.degree} · {education.school}
            </h3>
            <p className="font-mono text-xs text-ink-soft mt-1 mb-4 dark:text-paper/60">
              {education.location}
            </p>
            <ul className="space-y-2">
              {education.points.map((point) => (
                <li
                  key={point}
                  className="text-sm text-ink-soft leading-relaxed pl-4 relative before:content-['▸'] before:absolute before:left-0 before:text-signal dark:text-paper/70"
                >
                  {point}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}