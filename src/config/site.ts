/**
 * Central site identity. One source of truth for name, URL, logo, locale and
 * social profiles. Everything else (sitemap, robots, llms.txt, JSON-LD,
 * OG/Twitter cards, canonical URLs) reads from here.
 *
 * Values come from env vars so the site can go from blank slate to published
 * by setting a handful of NEXT_PUBLIC_* keys in .env.local or Vercel. Any
 * value left empty is skipped at render time so nothing like "Your Site"
 * ever leaks to Google or an LLM crawler.
 *
 * The address is the exception: it is worked out rather than typed in, so
 * that moving the studio onto its own domain is a change made in Vercel and
 * nowhere else. See resolveUrl below.
 */

function readList(value: string | undefined): string[] {
    if (!value) return [];
    return value
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean);
}

/** Trailing slash off, protocol on. Vercel's own vars arrive bare. */
function normaliseUrl(value: string | undefined): string {
    const trimmed = (value || "").trim().replace(/\/+$/, "");
    if (!trimmed) return "";
    return /^https?:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`;
}

/**
 * Where the site thinks it lives.
 *
 * NEXT_PUBLIC_BASE_URL wins whenever it is set, for a domain Vercel does
 * not know about or for pinning the address by hand. Left empty, the site
 * simply follows whatever domain is serving it:
 *
 *   VERCEL_PROJECT_PRODUCTION_URL  the project's production domain. That is
 *                                  the-body-method.vercel.app today, and it
 *                                  becomes the studio's own domain the day
 *                                  that domain is attached in Vercel.
 *   VERCEL_URL                     the one-off address of a preview build.
 *   localhost                      a laptop.
 *
 * So the canonical tags, the sitemap, robots.txt, llms.txt and the schema
 * are all correct today and all correct after the cutover, with nothing to
 * remember to change. A rebuild is needed for a new domain to take effect,
 * which attaching a domain in Vercel triggers anyway.
 */
function resolveUrl(): string {
    return (
        normaliseUrl(process.env.NEXT_PUBLIC_BASE_URL) ||
        normaliseUrl(process.env.NEXT_PUBLIC_VERCEL_PROJECT_PRODUCTION_URL) ||
        normaliseUrl(process.env.VERCEL_PROJECT_PRODUCTION_URL) ||
        normaliseUrl(process.env.NEXT_PUBLIC_VERCEL_URL) ||
        normaliseUrl(process.env.VERCEL_URL) ||
        `http://localhost:${process.env.PORT || 3000}`
    );
}

export const siteConfig = {
    name: process.env.NEXT_PUBLIC_SITE_NAME || "",
    url: resolveUrl(),
    description: process.env.NEXT_PUBLIC_SITE_DESCRIPTION || "",
    locale: process.env.NEXT_PUBLIC_SITE_LOCALE || "en-AU",
    logo: process.env.NEXT_PUBLIC_SITE_LOGO || "",
    ogImage: process.env.NEXT_PUBLIC_SITE_OG_IMAGE || "",
    sameAs: readList(process.env.NEXT_PUBLIC_SITE_SAME_AS),
    organizationType: process.env.NEXT_PUBLIC_ORG_TYPE || "Organization",
} as const;

export type SiteConfig = typeof siteConfig;

function isPreviewHost(url: string): boolean {
    const host = url
        .replace(/^https?:\/\//i, "")
        .split("/")[0]
        .split(":")[0]
        .toLowerCase();
    return (
        host === "localhost" ||
        host === "127.0.0.1" ||
        host.endsWith(".vercel.app")
    );
}

/**
 * True only when the site is answering on a real domain of its own.
 *
 * A vercel.app address and a laptop both render the finished article, meta
 * tags and all, so the studio can see exactly what Google would be handed.
 * What they do not do is invite Google in: the pages ask not to be indexed
 * and robots.txt turns every crawler away. Both of those switch themselves
 * on the day the site answers on thebodymethod.com.au, with the placeholder
 * copy gone by then rather than sitting in the index.
 */
export const siteIsPublic =
    Boolean(siteConfig.url) && !isPreviewHost(siteConfig.url);

/** True once the admin has set at least a name and URL. Used to gate
 *  schemas and OG tags so nothing branded leaks pre-publish. */
export function siteConfigReady(): boolean {
    return Boolean(siteConfig.name && siteConfig.url);
}
