const DEFAULT_SITE_URL = "https://aji-chomaini.vercel.app";

function normalizeSiteUrl(rawUrl: string): string {
  const normalized = rawUrl.startsWith("http") ? rawUrl : `https://${rawUrl}`;

  try {
    const parsed = new URL(normalized);
    parsed.pathname = "/";
    parsed.search = "";
    parsed.hash = "";
    return parsed.toString().replace(/\/$/, "");
  } catch {
    return DEFAULT_SITE_URL;
  }
}

export const siteUrl = normalizeSiteUrl(
  process.env.NEXT_PUBLIC_SITE_URL ?? process.env.SITE_URL ?? DEFAULT_SITE_URL,
);

export const siteHost = new URL(`${siteUrl}/`).host;

export const githubUrl = "https://github.com/aji-ayattulah";
export const linkedinUrl = "https://www.linkedin.com/in/aji-ayattulah-chomaini";
export const whatsappUrl = "https://wa.me/6282217943322";
export const xUrl = "";
export const youtubeUrl = "";
export const ogImageUrl = `${siteUrl}/opengraph-image`;
