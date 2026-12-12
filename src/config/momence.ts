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
