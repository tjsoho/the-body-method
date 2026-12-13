import { MetadataRoute } from "next";
import { supabase } from "@/utils/supabase";
import { siteConfig } from "@/config/site";

/**
 * The sitemap.
 *
 * Revalidates hourly so a content edit in Supabase updates the dates
 * Google sees without a redeploy, without hitting the database on
 * every request.
 *
 * The one rule in here, learned the hard way: a row in the database is
 * not a route. Routes live in the file system, so the list of them
 * lives in this file, written down. The database is read only for when
 * a page last changed, never for what pages exist. Doing it the other
 * way round put a 404 in the sitemap and listed two pages twice.
 */
export const revalidate = 3600;

/**
 * Every top-level route the site has. Add to this when you add a route
 * under src/app, because nothing else will do it for you.
 */
const STATIC_ROUTES: Array<{
    path: string;
    changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"];
    priority: number;
}> = [
    { path: "/", changeFrequency: "weekly", priority: 1.0 },
    { path: "/new-here", changeFrequency: "monthly", priority: 0.9 },
    { path: "/studios", changeFrequency: "monthly", priority: 0.9 },
    { path: "/studios/tugun-beach", changeFrequency: "monthly", priority: 0.8 },
    { path: "/studios/cornerstone", changeFrequency: "monthly", priority: 0.8 },
    { path: "/classes", changeFrequency: "monthly", priority: 0.8 },
    { path: "/memberships", changeFrequency: "monthly", priority: 0.9 },
    { path: "/private-pilates", changeFrequency: "monthly", priority: 0.8 },
    { path: "/our-people", changeFrequency: "monthly", priority: 0.7 },
    { path: "/life-at-tbm", changeFrequency: "monthly", priority: 0.7 },
    { path: "/about", changeFrequency: "monthly", priority: 0.6 },
    { path: "/book", changeFrequency: "weekly", priority: 0.9 },
    { path: "/timetable", changeFrequency: "daily", priority: 0.9 },
    { path: "/faq", changeFrequency: "monthly", priority: 0.6 },
    { path: "/contact", changeFrequency: "monthly", priority: 0.7 },
    { path: "/terms-policies", changeFrequency: "yearly", priority: 0.3 },
    { path: "/privacy-copyright", changeFrequency: "yearly", priority: 0.3 },
    { path: "/disclaimer", changeFrequency: "yearly", priority: 0.2 },
];

/**
 * Which route each row of the `pages` table holds the copy for.
 *
 * The slugs are storage keys, not addresses, and the two came apart
 * long ago: `teachers` is the copy for /our-people. The sitemap used to
 * publish every slug as a top-level URL, which is why it advertised
 * /teachers, a page that has never existed, and why /memberships and
 * /new-here each appeared twice, once from the list above and once from
 * here.
 *
 * A slug that is not in this map is ignored, which is the safe way
 * round: a new row can no longer invent a URL on its own.
 *
 * So any page that calls getPage needs a line here, as well as its line
 * in STATIC_ROUTES. The second one is the half people remember, because
 * STATIC_ROUTES is about routes and this is about content, and adding a
 * page sends you looking for routes.
 *
 * Miss this one and nothing breaks, which is the problem. The page
 * stays in the sitemap. It just reports the build time as its
 * last-modified date for ever, and carries on doing that after the
 * client has edited it. Nobody ever notices a stale date.
 */
const SLUG_TO_ROUTE: Record<string, string> = {
    home: "/",
    memberships: "/memberships",
    "new-here": "/new-here",
    teachers: "/our-people",
    timetable: "/timetable",
};

/**
 * There is no /blog route in the app yet, and the blogs table is empty.
 * It emits nothing today, so leaving the code here costs nothing, but
 * the moment somebody writes the first post the sitemap would start
 * handing Google /blog/<slug> for a page that does not exist. Turn this
 * on in the same change that adds the route, not before.
 */
const BLOG_ROUTE_EXISTS = false;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
    const baseUrl = siteConfig.url;
    const now = new Date();

    /** When each route last changed, for the routes the database knows. */
    const lastModified = new Map<string, Date>();

    try {
        const { data: pages } = await supabase
            .from("pages")
            .select("slug, updated_at");
        for (const row of pages ?? []) {
            const route = row.slug ? SLUG_TO_ROUTE[row.slug] : undefined;
            if (!route || !row.updated_at) continue;
            lastModified.set(route, new Date(row.updated_at));
        }
    } catch (err) {
        console.error("sitemap: failed to load page dates", err);
    }

    const entries: MetadataRoute.Sitemap = STATIC_ROUTES.map((r) => ({
        url: `${baseUrl}${r.path}`,
        lastModified: lastModified.get(r.path) ?? now,
        changeFrequency: r.changeFrequency,
        priority: r.priority,
    }));

    if (BLOG_ROUTE_EXISTS) {
        try {
            const { data: posts } = await supabase
                .from("blogs")
                .select("slug, updated_at, created_at");
            for (const row of posts ?? []) {
                if (!row.slug) continue;
                const modified = row.updated_at || row.created_at;
                entries.push({
                    url: `${baseUrl}/blog/${row.slug}`,
                    lastModified: modified ? new Date(modified) : now,
                    changeFrequency: "monthly",
                    priority: 0.6,
                });
            }
        } catch (err) {
            console.error("sitemap: failed to load blog posts", err);
        }
    }

    /**
     * Last guard. Nothing above should be able to produce the same URL
     * twice now, but a duplicate in a sitemap is the kind of thing
     * nobody notices for months, so it is worth the three lines.
     */
    const seen = new Set<string>();
    return entries.filter((entry) => {
        if (seen.has(entry.url)) return false;
        seen.add(entry.url);
        return true;
    });
}
