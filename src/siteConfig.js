// ── Single source of truth for contact info & social links ──
// Update values here and they propagate to the Nav, Contact section,
// Projects section, and the WhatsApp bot automatically.

// TODO: replace with your real GitHub profile (or per-project repo URLs
// in Projects.jsx) once you share it.
export const GITHUB_URL = "https://github.com/your-username";

export const LINKEDIN_URL =
  "https://www.linkedin.com/in/ronit-rai-prem-chand-2962892ab";

export const REDDIT_URL = "https://www.reddit.com/user/Apprehensive_Fill992/";

export const EMAIL = "Ronitraioad@gmail.com";

// Resume number, formatted for wa.me (no +, no spaces).
export const WHATSAPP_NUMBER = "923361321033";

// TODO: point at a hosted resume PDF once available.
export const RESUME_URL = "#";

export function waLink(message) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}
