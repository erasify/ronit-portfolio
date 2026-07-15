import { EMAIL, GITHUB_URL, LINKEDIN_URL, REDDIT_URL, waLink } from "../siteConfig";

export default function Contact() {
  return (
    <section id="contact" className="bg-ink text-paper dark:bg-white/[0.03] dark:border-t dark:border-paper/10">
      <div className="max-w-6xl mx-auto px-6 py-24">
        <p className="font-mono text-sm text-data mb-5 tracking-wide">
          // contact
        </p>
        <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight mb-6 max-w-lg">
          Let's build something.
        </h2>
        <p className="text-paper/70 max-w-md leading-relaxed mb-10">
          Open to remote and on-site roles, internships, and freelance work
          in ML, data, and full-stack development. Fastest way to reach me
          is WhatsApp.
        </p>

        <div className="flex flex-wrap gap-4">
          <a
            href={waLink("Hi Ronit, I found your portfolio and wanted to connect.")}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-md bg-[#25D366] text-ink px-5 py-3 text-sm font-semibold hover:brightness-95 transition"
          >
            <WhatsAppIcon />
            Chat on WhatsApp
          </a>

          <a
            href={`mailto:${EMAIL}`}
            className="inline-flex items-center gap-2 rounded-md border border-paper/20 px-5 py-3 text-sm font-medium text-paper hover:border-paper/50 transition"
          >
            {EMAIL}
          </a>
        </div>

        {/* Social links */}
        <div className="mt-8 flex flex-wrap items-center gap-3">
          <a
            href={GITHUB_URL}
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
            className="inline-flex items-center justify-center w-11 h-11 rounded-md border border-paper/15 text-paper/80 hover:text-paper hover:border-paper/40 transition-colors"
          >
            <GitHubIcon />
          </a>
          <a
            href={LINKEDIN_URL}
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn"
            className="inline-flex items-center justify-center w-11 h-11 rounded-md border border-paper/15 text-paper/80 hover:text-paper hover:border-paper/40 transition-colors"
          >
            <LinkedInIcon />
          </a>
          <a
            href={REDDIT_URL}
            target="_blank"
            rel="noreferrer"
            aria-label="Reddit"
            className="inline-flex items-center justify-center w-11 h-11 rounded-md border border-paper/15 text-paper/80 hover:text-paper hover:border-paper/40 transition-colors"
          >
            <RedditIcon />
          </a>
        </div>

        <div className="mt-14 pt-8 border-t border-paper/10 flex flex-wrap gap-x-10 gap-y-3 font-mono text-xs text-paper/50">
          <span>Karachi, Pakistan</span>
          <span>+92 336 132 1033</span>
          <span>BS CS &apos;27 · Sukkur IBA University</span>
        </div>
      </div>
    </section>
  );
}

function WhatsAppIcon() {
  return (
    <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true">
      <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2 22l5.28-1.38a9.9 9.9 0 0 0 4.76 1.21h.01c5.46 0 9.9-4.45 9.9-9.91C21.96 6.45 17.5 2 12.04 2Zm5.8 14.02c-.24.68-1.4 1.3-1.93 1.38-.5.08-1.1.11-1.78-.11-.41-.13-.94-.3-1.62-.6-2.85-1.23-4.71-4.1-4.85-4.29-.14-.19-1.16-1.54-1.16-2.94s.72-2.08.98-2.36c.24-.28.54-.35.72-.35.18 0 .36 0 .52.01.17.01.39-.06.61.47.24.57.81 1.97.88 2.11.07.14.12.3.02.49-.1.19-.14.3-.28.47-.14.16-.3.36-.42.49-.14.14-.29.29-.13.57.17.28.75 1.24 1.62 2.01 1.12.99 2.06 1.3 2.34 1.44.28.14.44.12.6-.07.17-.19.72-.83.91-1.12.19-.28.38-.23.63-.14.26.09 1.65.78 1.93.92.28.14.47.21.53.33.08.14.08.75-.16 1.42Z" />
    </svg>
  );
}

function GitHubIcon() {
  return (
    <svg viewBox="0 0 24 24" width="19" height="19" fill="currentColor" aria-hidden="true">
      <path d="M12 2C6.48 2 2 6.58 2 12.2c0 4.49 2.87 8.3 6.84 9.65.5.1.68-.22.68-.49 0-.24-.01-.88-.01-1.72-2.78.62-3.37-1.36-3.37-1.36-.46-1.2-1.11-1.52-1.11-1.52-.9-.63.07-.62.07-.62 1 .07 1.53 1.05 1.53 1.05.89 1.56 2.34 1.11 2.91.85.09-.66.35-1.11.63-1.37-2.22-.26-4.56-1.14-4.56-5.06 0-1.12.39-2.03 1.03-2.75-.1-.26-.45-1.31.1-2.72 0 0 .84-.28 2.75 1.05a9.3 9.3 0 0 1 2.5-.35c.85 0 1.7.12 2.5.35 1.91-1.33 2.75-1.05 2.75-1.05.55 1.41.2 2.46.1 2.72.64.72 1.03 1.63 1.03 2.75 0 3.93-2.34 4.79-4.57 5.05.36.32.68.94.68 1.9 0 1.37-.01 2.47-.01 2.81 0 .27.18.6.69.49A10.02 10.02 0 0 0 22 12.2C22 6.58 17.52 2 12 2Z" />
    </svg>
  );
}

function LinkedInIcon() {
  return (
    <svg viewBox="0 0 24 24" width="19" height="19" fill="currentColor" aria-hidden="true">
      <path d="M6.94 8.5H3.56V20.5H6.94V8.5ZM5.25 3.5A2 2 0 1 0 5.25 7.5 2 2 0 0 0 5.25 3.5ZM20.5 20.5V13.9c0-3.54-1.89-5.19-4.4-5.19a3.8 3.8 0 0 0-3.44 1.9V8.5H9.28c.05 1 0 12 0 12h3.38v-6.7c0-.36.03-.72.13-.98.29-.72.94-1.46 2.04-1.46 1.44 0 2.02 1.1 2.02 2.7v6.44H20.5Z" />
    </svg>
  );
}

function RedditIcon() {
  return (
    <svg viewBox="0 0 24 24" width="19" height="19" fill="currentColor" aria-hidden="true">
      <path d="M22 12.06c0-1.15-.93-2.08-2.08-2.08a2.06 2.06 0 0 0-1.44.58 9.9 9.9 0 0 0-5.15-1.6l.98-4.4 3.15.7a1.5 1.5 0 1 0 .18-.86l-3.56-.79a.44.44 0 0 0-.52.33l-1.1 4.94a9.9 9.9 0 0 0-5.24 1.6 2.06 2.06 0 0 0-1.42-.57A2.08 2.08 0 0 0 4.74 12a2.05 2.05 0 0 0 1.05 1.8 3.6 3.6 0 0 0-.04.55c0 3.05 3.33 5.53 7.44 5.53s7.44-2.48 7.44-5.53c0-.18-.01-.36-.04-.53A2.05 2.05 0 0 0 22 12.06Zm-13.4 1.5a1.35 1.35 0 1 1 2.7 0 1.35 1.35 0 0 1-2.7 0Zm7.25 3.4c-.87.87-2.53.93-3.02.93-.5 0-2.16-.07-3.02-.93a.4.4 0 0 1 .57-.57c.55.55 1.71.75 2.45.75.74 0 1.91-.2 2.45-.75a.4.4 0 1 1 .57.57Zm-.24-2.05a1.35 1.35 0 1 1 0-2.7 1.35 1.35 0 0 1 0 2.7Z" />
    </svg>
  );
}