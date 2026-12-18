/* ************************************************************
                        NOTES
   The studio's Momence account, in one place.

   Momence has no public developer API and does not hand out
   API keys. What it does have is the read-only service behind
   its own embeddable schedule plugin, which serves this
   studio's timetable to anyone who asks. That is what the
   timetable on this site reads, so nothing here is a secret
   and none of it belongs in an environment variable.

   Booking and payment stay on Momence. Every "book" button
   ends up on momence.com, on the checkout page for that exact
   class, so cards, memberships, class packs and refunds are
   all still Momence's problem rather than ours. See
   src/lib/momence.ts for why it is drawn that way.

   The host id comes from the studio's own Momence dashboard
   (momence.com/dashboard/344753). It changes only if the
   studio moves to a different Momence account.
************************************************************ */

export const MOMENCE_HOST_ID = 344753;

/** The studio's public Momence page. Also the fallback booking link. */
export const MOMENCE_HOST_SLUG = "the-body-method-QJrwuU";

export const MOMENCE_SITE = "https://momence.com";

/** Momence's read-only service. Public, unauthenticated, CORS-open. */
export const MOMENCE_READ_API = "https://readonly-api.momence.com";

/**
 * Queensland does not observe daylight saving, so this offset is
 * fixed all year and the timetable can build day boundaries from
 * it without a timezone library.
 */
export const MOMENCE_TIME_ZONE = "Australia/Brisbane";
export const MOMENCE_UTC_OFFSET = "+10:00";

/**
 * Checkout for one class. skipPreview sends people straight to the
 * booking step rather than a marketing preview of the class, since
 * they have already read all of that on our own page.
 */
export function momenceSessionUrl(sessionId: number): string {
    return `${MOMENCE_SITE}/s/${sessionId}?skipPreview=true`;
}

/**
 * Checkout for one pass or membership.
 *
 * Momence ignores the slug and routes on the id alone, so this
 * could be any word at all. It gets a real one anyway: the slug
 * is what shows in the address bar, and "x" in a link someone is
 * about to put a card into does not inspire much confidence.
 */
export function momenceMembershipUrl(membershipId: number, name: string): string {
    const slug =
        name
            .toLowerCase()
            .replace(/[^a-z0-9]+/g, "-")
            .replace(/^-+|-+$/g, "") || "pass";
    return `${MOMENCE_SITE}/The-Body-Method/membership/${slug}/${membershipId}`;
}

/** Momence's own appointments booker. Designed to be embedded. */
export const MOMENCE_APPOINTMENTS_URL = `${MOMENCE_SITE}/appointments/${MOMENCE_HOST_ID}`;

/** Momence's gift card shop. Designed to be embedded. */
export const MOMENCE_GIFT_CARDS_URL = `${MOMENCE_SITE}/gcc/${MOMENCE_HOST_ID}`;

/**
 * How long a timetable response may be reused. Spots remaining is
 * live data and a class can sell out between two visitors, so this
 * is deliberately short. It still spares Momence a request per
 * visitor on a busy morning.
 */
export const MOMENCE_SCHEDULE_TTL_SECONDS = 30;

/** Studios, teachers and class names change rarely. */
export const MOMENCE_FILTERS_TTL_SECONDS = 3600;

/**
 * Prices change a few times a year, and reading them costs one
 * request per product, so the pass list is held for an hour.
 */
export const MOMENCE_PASSES_TTL_SECONDS = 3600;

/* ************************************************************
   The handful of products the site links to by name.

   Most buttons want the timetable, where every pass is listed
   and priced from Momence. These four are the ones the copy
   names outright ("start my 21 days", "choose dual"), so sending
   someone to a list to find the thing the button just promised
   them is a step they should not have to take.

   Ids come from the studio's Momence account and were checked
   against the live checkout. If one is retired in Momence the
   link 404s, which is why nothing else is hard-coded this way.
************************************************************ */
export const MOMENCE_PRODUCTS = {
    immersion21Day: { id: 942216, name: "Find Your Flow: TBM 21 Day Immersion" },
    unlimitedCornerstone: { id: 940616, name: "Unlimited Mat Classes - Cornerstone" },
    unlimitedTugun: { id: 942187, name: "Unlimited Reformer Classes - Tugun Beach" },
    dualStudio: { id: 942189, name: "Dual Studio Limited Membership" },
} as const;

/** Checkout for one of the named products above. */
export function momenceProductUrl(
    key: keyof typeof MOMENCE_PRODUCTS,
): string {
    const p = MOMENCE_PRODUCTS[key];
    return momenceMembershipUrl(p.id, p.name);
}
