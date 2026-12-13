/* ************************************************************
                        NOTES
   Reading the studio's timetable out of Momence.

   WHY THE BOOKING BUTTON LEAVES THE SITE
   Momence publishes no developer API and issues no API keys;
   the dashboard has no API section at all. The only booking
   endpoint that exists is the private one behind Momence's own
   schedule plugin, and it has two problems. It books a class
   against a pass the customer already owns, so it cannot take
   a payment and cannot help a first-timer. And it authenticates
   through an OAuth client whose redirect URLs only Momence can
   add, which is not a self-serve setting. So booking is handed
   to Momence at the last step, on the checkout page for that
   exact class. We never see a card number, we store nothing
   about a customer, and there is no payment surface here to
   get wrong.

   What we do own is everything before that step: the schedule,
   the filters, the design and the speed. That is the part that
   was bad.

   WHY THIS RUNS ON THE SERVER
   Momence allows browser requests, but going through our own
   route means one cached response serves everyone for half a
   minute, the browser never learns a third-party address, and
   the day Momence changes a field name only this file changes.
************************************************************ */

import { findClassType } from "@/config/class-types";
import {
    MOMENCE_FILTERS_TTL_SECONDS,
    MOMENCE_HOST_ID,
    MOMENCE_READ_API,
    MOMENCE_SCHEDULE_TTL_SECONDS,
    MOMENCE_TIME_ZONE,
    MOMENCE_UTC_OFFSET,
    momenceSessionUrl,
} from "@/config/momence";

/* ============ WHAT WE HAND THE UI ============ */

export type Studio = { id: number; name: string };
export type Teacher = { id: number; name: string };

export type TimetableFilters = {
    studios: Studio[];
    teachers: Teacher[];
};

export type TimetableSession = {
    id: number;
    name: string;
    /** Momence keeps the class description in a field called "level". */
    description: string;
    image: string | null;
    /** ISO instants. The UI formats them in the studio's timezone. */
    startsAt: string;
    endsAt: string;
    durationMinutes: number;
    studio: string;
    studioId: number | null;
    teacher: string;
    teacherId: number | null;
    /** Drop-in price. Null when the class is free or price is hidden. */
    price: number | null;
    currency: string;
    /** Null when the studio has chosen not to publish spot counts. */
    spotsLeft: number | null;
    capacity: number | null;
    isFull: boolean;
    waitlistOpen: boolean;
    isCancelled: boolean;
    /** Where the book button goes. Always a Momence checkout page. */
    bookingUrl: string;
};

export type TimetablePage = {
    sessions: TimetableSession[];
    /** True when another page of results exists after this one. */
    hasMore: boolean;
    total: number;
};

/* ============ WHAT MOMENCE HANDS US ============ */

type RawSession = {
    id: number;
    sessionName?: string | null;
    level?: string | null;
    image?: string | null;
    startsAt: string;
    endsAt: string;
    durationMinutes?: number | null;
    location?: string | null;
    locationId?: number | null;
    teacher?: string | null;
    teacherId?: number | null;
    price?: number | null;
    fixedTicketPrice?: number | null;
    currency?: string | null;
    capacity?: number | null;
    remainingSpots?: { remaining?: number | null; total?: number | null } | null;
    allowWaitlist?: boolean | null;
    waitlistFull?: boolean | null;
    isCancelled?: boolean | null;
    freeEvent?: boolean | null;
};

type RawConfig = {
    locations?: { id: number; location: string }[] | null;
    teachers?: { id: number; firstName: string; lastName: string }[] | null;
};

/* ============ DAYS, IN THE STUDIO'S TIMEZONE ============ */

const DAY_KEY = new Intl.DateTimeFormat("en-CA", {
    timeZone: MOMENCE_TIME_ZONE,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
});

/** "2026-12-13" for the Brisbane day a given instant falls on. */
export function studioDayKey(when: Date = new Date()): string {
    return DAY_KEY.format(when);
}

/** The next `count` Brisbane days, starting today. */
export function studioDayKeys(count: number, from: Date = new Date()): string[] {
    const first = studioDayKey(from);
    const [y, m, d] = first.split("-").map(Number);
    const keys: string[] = [];
    for (let i = 0; i < count; i += 1) {
        // Built in UTC so the arithmetic never crosses a local DST seam.
        const day = new Date(Date.UTC(y, m - 1, d + i));
        keys.push(day.toISOString().slice(0, 10));
    }
    return keys;
}

/**
 * Where a day's listing starts. On today that is now, not midnight:
 * a class that began an hour ago cannot be booked and pushes the
 * bookable ones off the first screen.
 */
function dayStartISO(dayKey: string, now: Date = new Date()): string {
    const midnight = new Date(`${dayKey}T00:00:00${MOMENCE_UTC_OFFSET}`);
    return (midnight.getTime() > now.getTime() ? midnight : now).toISOString();
}

function dayEndISO(dayKey: string): string {
    return new Date(`${dayKey}T23:59:59.999${MOMENCE_UTC_OFFSET}`).toISOString();
}

/* ============ THE CALLS ============ */

const BASE = `${MOMENCE_READ_API}/host-plugins/host/${MOMENCE_HOST_ID}/host-schedule`;

async function readMomence<T>(url: string, ttlSeconds: number): Promise<T | null> {
    try {
        const res = await fetch(url, {
            headers: { accept: "application/json" },
            next: { revalidate: ttlSeconds },
        });
        if (!res.ok) return null;
        return (await res.json()) as T;
    } catch {
        // A timetable that cannot load is not a reason to fail the page.
        // The caller falls back to sending people to Momence instead.
        return null;
    }
}

/** Studio and teacher lists, for the filter row. */
export async function getTimetableFilters(): Promise<TimetableFilters> {
    const raw = await readMomence<RawConfig>(BASE, MOMENCE_FILTERS_TTL_SECONDS);
    if (!raw) return { studios: [], teachers: [] };

    return {
        studios: (raw.locations ?? []).map((l) => ({
            id: l.id,
            name: l.location.trim(),
        })),
        teachers: (raw.teachers ?? [])
            .map((t) => ({
                id: t.id,
                name: `${t.firstName ?? ""} ${t.lastName ?? ""}`.replace(/\s+/g, " ").trim(),
            }))
            .filter((t) => t.name.length > 0)
            .sort((a, b) => a.name.localeCompare(b.name)),
    };
}

export type TimetableQuery = {
    /** A Brisbane day key, "2026-12-13". */
    day: string;
    studioId?: number | null;
    teacherId?: number | null;
    /** A CLASS_TYPES id, e.g. "reformer". Null for every class. */
    classType?: string | null;
    page?: number;
    pageSize?: number;
};

export async function getTimetable(query: TimetableQuery): Promise<TimetablePage | null> {
    const pageSize = query.pageSize ?? 40;
    const page = query.page ?? 0;

    const params = new URLSearchParams({
        fromDate: dayStartISO(query.day),
        toDate: dayEndISO(query.day),
        pageSize: String(pageSize),
        page: String(page),
        timeZone: MOMENCE_TIME_ZONE,
    });
    if (query.studioId) params.append("locationIds[]", String(query.studioId));
    if (query.teacherId) params.append("teacherIds[]", String(query.teacherId));

    const raw = await readMomence<{
        payload?: RawSession[] | null;
        pagination?: { totalCount?: number | null } | null;
    }>(`${BASE}/sessions?${params.toString()}`, MOMENCE_SCHEDULE_TTL_SECONDS);

    if (!raw) return null;

    const all = (raw.payload ?? []).map(normalise);

    /* Momence cannot filter by kind of class: a session carries a
       name and nothing else to group by, so this is matched here
       instead. It is safe to do after the fetch only because a day
       holds at most about sixteen classes and pageSize is 40, so a
       day always arrives whole and nothing can be filtered out of a
       page we never asked for. */
    const type = findClassType(query.classType);
    const sessions = type ? all.filter((s) => type.pattern.test(s.name)) : all;

    const total = type
        ? sessions.length
        : (raw.pagination?.totalCount ?? sessions.length);

    return {
        sessions,
        total,
        hasMore: !type && (page + 1) * pageSize < total,
    };
}

function normalise(s: RawSession): TimetableSession {
    const remaining = s.remainingSpots?.remaining;
    const spotsLeft = typeof remaining === "number" ? remaining : null;
    const price = s.freeEvent ? 0 : (s.fixedTicketPrice ?? s.price ?? null);

    return {
        id: s.id,
        name: (s.sessionName ?? "Class").trim(),
        description: (s.level ?? "").trim(),
        image: s.image ?? null,
        startsAt: s.startsAt,
        endsAt: s.endsAt,
        durationMinutes: s.durationMinutes ?? 0,
        studio: (s.location ?? "").trim(),
        studioId: s.locationId ?? null,
        teacher: (s.teacher ?? "").trim(),
        teacherId: s.teacherId ?? null,
        price,
        currency: (s.currency ?? "aud").toUpperCase(),
        spotsLeft,
        capacity: s.remainingSpots?.total ?? s.capacity ?? null,
        isFull: spotsLeft !== null && spotsLeft <= 0,
        waitlistOpen: Boolean(s.allowWaitlist) && !s.waitlistFull,
        isCancelled: Boolean(s.isCancelled),
        bookingUrl: momenceSessionUrl(s.id),
    };
}
