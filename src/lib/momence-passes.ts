/* ************************************************************
   The studio's passes and memberships, read live from Momence.

   WHY THIS EXISTS AT ALL
   The prices for these used to live in our own CMS, on the
   memberships page. That meant two copies of every price, and
   the one customers saw was the one nobody updated. These come
   from the same record Momence charges against, so they cannot
   drift.

   WHAT MOMENCE GIVES US
   Nothing as tidy as one endpoint. The landing payload lists
   which products the studio has chosen to show publicly, with
   their ids and the order to show them in, but no prices. The
   price lives on a per-product record. So this does one call
   for the list, then one per product.

   That is 25 requests, which is why nothing here runs per page
   view: unstable_cache holds the finished, already-grouped
   result for an hour. Prices change a few times a year. The
   fetch-level cache is deliberately NOT relied on, because this
   page is force-dynamic and that would leave the behaviour
   resting on a Next.js detail rather than on something stated
   here.

   WHAT IS NOT HERE
   Momence has 41 products on this account; 24 are flagged
   "featured at checkout" and those are the only ones the
   landing payload returns. The other 17 are retired Black
   Friday packs, staff industry rates and a migration
   placeholder, all deliberately hidden. Momence's own public
   page shows the same 24, so this matches it rather than
   exposing things the studio chose to hide.
************************************************************ */

import { unstable_cache } from "next/cache";
import {
    MOMENCE_HOST_SLUG,
    MOMENCE_PASSES_TTL_SECONDS,
    MOMENCE_SITE,
    momenceMembershipUrl,
} from "@/config/momence";

/* ------------------------------------------------------------
   Types
------------------------------------------------------------ */

export type PassGroupKey =
    | "intro"
    | "memberships"
    | "tugun"
    | "cornerstone"
    | "semi-private"
    | "duet"
    | "private"
    | "other";

export type Pass = {
    id: number;
    /** Trimmed for display: validity and studio suffixes removed. */
    name: string;
    /** Momence's own wording, used where the full name matters. */
    fullName: string;
    price: number;
    currency: string;
    /** How many classes a pack holds. Null for anything unlimited. */
    classes: number | null;
    /** Price per class, to one decimal place. Null unless it helps. */
    perClass: number | null;
    /** One short line: what you get. */
    meta: string;
    /** One short line: how long it lasts. Empty when there is nothing to say. */
    validity: string;
    href: string;
};

export type PassGroup = {
    key: PassGroupKey;
    label: string;
    /** Shown under the label. Empty when the label says enough. */
    note: string;
    passes: Pass[];
};

/* ------------------------------------------------------------
   Momence's shapes
------------------------------------------------------------ */

type LandingPayload = {
    message?: {
        info?: {
            featuredMemberships?: { id: number; name: string; order: number }[];
        };
    };
};

type RawPass = {
    id: number;
    name?: string;
    type?: string;
    price?: number;
    currency?: string;
    duration?: number | null;
    durationUnit?: string | null;
    numberOfEvents?: number | null;
    autoRenew?: boolean;
    activateOnFirstUse?: boolean;
};

/* ------------------------------------------------------------
   Reading
------------------------------------------------------------ */

/**
 * One fetch, with every failure flattened to null. A pass list
 * that will not load must never take the timetable down with it.
 */
async function readJson<T>(url: string): Promise<T | null> {
    try {
        const res = await fetch(url, {
            headers: { accept: "application/json" },
            signal: AbortSignal.timeout(8000),
        });
        if (!res.ok) return null;
        return (await res.json()) as T;
    } catch {
        return null;
    }
}

/* ------------------------------------------------------------
   Tidying Momence's wording
------------------------------------------------------------ */

/**
 * Momence names carry their own small print: "10 Class Pass -
 * Tugun (valid 6 months)". The validity becomes its own line and
 * the studio is already the group heading, so both come off the
 * name rather than being repeated three times down a column.
 */
function tidyName(raw: string, group: PassGroupKey): string {
    let name = raw.replace(/\s*\(valid[^)]*\)\s*/i, "").trim();

    if (group === "tugun" || group === "cornerstone") {
        name = name.replace(/\s*-\s*(tugun(\s+beach)?|cornerstone)\s*$/i, "").trim();
    }
    // "5 Semi Private Classes" and "5 Duet Class Passes" already
    // sit under their own heading.
    if (group === "semi-private") {
        name = name.replace(/\s*semi[\s-]*private\s*/i, " ").replace(/\s+/g, " ").trim();
    }
    if (group === "duet") {
        name = name.replace(/\s*duet\s*/i, " ").replace(/\s+/g, " ").trim();
    }
    if (group === "private") {
        name = name.replace(/\s*private\s*/i, " ").replace(/\s+/g, " ").trim();
    }
    return name || raw;
}

/**
 * Which section a product belongs in, decided on its name.
 *
 * Momence has no category field, so the name is the only signal
 * there is. The "other" bucket is the point of the exercise: if
 * the studio renames something, it still renders, under a plain
 * heading, rather than disappearing from the page silently.
 *
 * Order matters. "Semi Private" contains "Private".
 */
function classify(raw: RawPass): PassGroupKey {
    const n = (raw.name ?? "").toLowerCase();

    if (/new client|immersion|21 day|intro/.test(n)) return "intro";
    if (/semi[\s-]*private/.test(n)) return "semi-private";
    if (/duet/.test(n)) return "duet";
    if (/private/.test(n)) return "private";
    if (raw.type === "subscription") return "memberships";
    if (/tugun/.test(n)) return "tugun";
    if (/cornerstone/.test(n)) return "cornerstone";
    return "other";
}

/** "6 months", "21 days", "1 month". */
function spell(count: number, unit: string): string {
    const u = unit.replace(/s$/, "");
    return `${count} ${u}${count === 1 ? "" : "s"}`;
}

function normalise(raw: RawPass): Pass | null {
    if (typeof raw.price !== "number" || !raw.name) return null;

    const group = classify(raw);
    const classes = typeof raw.numberOfEvents === "number" ? raw.numberOfEvents : null;
    const unlimited = classes === null;

    // Per-class only earns its place on a multi-class pack, where
    // it is the number people are actually comparing.
    const perClass =
        classes !== null && classes > 1 && raw.price > 0
            ? Math.round((raw.price / classes) * 10) / 10
            : null;

    const weekly = raw.autoRenew === true;
    const duration =
        typeof raw.duration === "number" && raw.durationUnit
            ? spell(raw.duration, raw.durationUnit)
            : null;

    let meta: string;
    if (!unlimited) {
        meta = classes === 1 ? "1 class" : `${classes} classes`;
    } else if (weekly) {
        meta = "Unlimited classes";
    } else {
        meta = duration ? `Unlimited for ${duration}` : "Unlimited classes";
    }

    let validity = "";
    if (weekly) {
        validity = "Billed weekly, cancel any time";
    } else if (!unlimited && duration) {
        validity = `Valid ${duration}`;
    } else if (raw.activateOnFirstUse) {
        validity = "Starts at your first class";
    }

    return {
        id: raw.id,
        name: tidyName(raw.name, group),
        fullName: raw.name,
        price: raw.price,
        currency: (raw.currency ?? "aud").toUpperCase(),
        classes,
        perClass,
        meta,
        validity,
        href: momenceMembershipUrl(raw.id, raw.name),
    };
}

/* ------------------------------------------------------------
   Grouping
------------------------------------------------------------ */

const GROUPS: { key: PassGroupKey; label: string; note: string }[] = [
    {
        key: "intro",
        label: "New here",
        note: "The two ways to start. Both are for first-time clients.",
    },
    {
        key: "memberships",
        label: "Memberships",
        note: "Paid weekly. Stop whenever you like.",
    },
    { key: "tugun", label: "Class packs, Tugun Beach", note: "" },
    { key: "cornerstone", label: "Class packs, Cornerstone", note: "" },
    { key: "semi-private", label: "Semi-private", note: "" },
    { key: "duet", label: "Duet", note: "Two of you, one teacher." },
    { key: "private", label: "Private", note: "One to one." },
    { key: "other", label: "Other passes", note: "" },
];

/* ------------------------------------------------------------
   The one export
------------------------------------------------------------ */

async function readPasses(): Promise<PassGroup[]> {
    const landing = await readJson<LandingPayload>(
        `https://api.momence.com/schedule/GetLatestStandalone` +
            `?hostUrl=${encodeURIComponent(MOMENCE_HOST_SLUG)}` +
            `&timezoneOffset=10&excludeCollections=true`,
    );

    const featured = landing?.message?.info?.featuredMemberships;
    if (!featured?.length) return [];

    // Momence's own display order, kept so the studio stays in
    // charge of what comes first within a section.
    const ordered = [...featured].sort((a, b) => (a.order ?? 0) - (b.order ?? 0));

    const raws = await Promise.all(
        ordered.map((m) =>
            readJson<RawPass>(`${MOMENCE_SITE}/_api/primary/plugin/memberships/${m.id}`),
        ),
    );

    const byGroup = new Map<PassGroupKey, Pass[]>();
    raws.forEach((raw) => {
        if (!raw) return;
        const pass = normalise(raw);
        if (!pass) return;
        const key = classify(raw);
        const list = byGroup.get(key) ?? [];
        list.push(pass);
        byGroup.set(key, list);
    });

    // Cheapest first inside a section: it reads as a ladder, and
    // it puts the single class next to the pack that beats it.
    return GROUPS.map((g) => ({
        ...g,
        passes: (byGroup.get(g.key) ?? []).sort((a, b) => a.price - b.price),
    })).filter((g) => g.passes.length > 0);
}

/**
 * Prices change a handful of times a year, and the read costs 25
 * requests, so this is held for an hour rather than fetched per
 * view. See the file header for why the cache is explicit.
 */
export const getPasses = unstable_cache(readPasses, ["momence-passes"], {
    revalidate: MOMENCE_PASSES_TTL_SECONDS,
    tags: ["momence-passes"],
});
