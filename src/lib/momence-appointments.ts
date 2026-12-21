/* ************************************************************
   The studio's appointment services, read live from Momence.

   WHY THIS EXISTS
   Appointments used to be Momence's own booker in an iframe on
   our page. It opened on an empty dropdown, so someone who had
   already picked "private" on our site had to pick it again in
   a page that looks nothing like ours. It also never resized,
   because Momence sends no height messages, so it sat clipped
   at its opening height.

   So the list is ours now and the booking is still theirs. We
   show what the studio offers, in our own type, and the button
   opens Momence on that exact service.

   WHERE THE DATA COMES FROM
   The same endpoint Momence's own booker calls once you choose
   the appointment type. It needs no key and returns the
   service records the studio charges against, so the prices
   here cannot drift from the prices at checkout.

   WHAT IS NOT HERE
   Availability. Momence publishes no read-only service for a
   teacher's diary, so the times live on their side and we hand
   over before the calendar. This is the honest boundary: we
   show what you can book and what it costs, they own when.
************************************************************ */

import { unstable_cache } from "next/cache";
import {
    MOMENCE_APPOINTMENT_BOARD_ID,
    MOMENCE_APPOINTMENTS_TTL_SECONDS,
    MOMENCE_SITE,
    momenceAppointmentUrl,
} from "@/config/momence";

/* ------------------------------------------------------------
   Types
------------------------------------------------------------ */

export type AppointmentService = {
    id: number;
    name: string;
    /** The studio's own words. Empty when they have not written any. */
    description: string;
    price: number;
    /** "per person" when two people pay, otherwise "". */
    priceNote: string;
    /** "60 min", or "45 to 60 min" where the service has a range. */
    duration: string;
    /** "Up to 2 people" for a duet, "" for a one to one. */
    capacity: string;
    /** True where Momence takes this as a request the studio approves. */
    byRequest: boolean;
    href: string;
};

/* ------------------------------------------------------------
   Reading
------------------------------------------------------------ */

const SERVICES_URL = `${MOMENCE_SITE}/_api/primary/plugin/appointment-boards/${MOMENCE_APPOINTMENT_BOARD_ID}/services`;

type RawService = {
    id?: unknown;
    name?: unknown;
    description?: unknown;
    priceInCurrency?: unknown;
    minDurationInMinutes?: unknown;
    maxDurationInMinutes?: unknown;
    maxAttendeeCapacity?: unknown;
    isPricePerAttendee?: unknown;
    isRequestableOnly?: unknown;
    isDeleted?: unknown;
    isPrivate?: unknown;
};

function num(value: unknown): number | null {
    return typeof value === "number" && Number.isFinite(value) ? value : null;
}

function spellDuration(min: number | null, max: number | null): string {
    if (min === null && max === null) return "";
    if (min === null || max === null) return `${min ?? max} min`;
    if (min === max) return `${min} min`;
    return `${min} to ${max} min`;
}

function spellCapacity(capacity: number | null): string {
    if (capacity === null || capacity <= 1) return "";
    return `Up to ${capacity} people`;
}

function shape(raw: RawService): AppointmentService | null {
    const id = num(raw.id);
    const price = num(raw.priceInCurrency);
    if (id === null || price === null) return null;
    if (typeof raw.name !== "string" || !raw.name.trim()) return null;

    /* Deleted and private services are on the record but not on
       Momence's own page, so they are not on ours either. */
    if (raw.isDeleted === true || raw.isPrivate === true) return null;

    const perAttendee = raw.isPricePerAttendee === true;

    return {
        id,
        name: raw.name.trim(),
        description: typeof raw.description === "string" ? raw.description.trim() : "",
        price,
        priceNote: perAttendee ? "per person" : "",
        duration: spellDuration(num(raw.minDurationInMinutes), num(raw.maxDurationInMinutes)),
        capacity: spellCapacity(num(raw.maxAttendeeCapacity)),
        byRequest: raw.isRequestableOnly === true,
        href: momenceAppointmentUrl(id),
    };
}

async function readAppointments(): Promise<AppointmentService[]> {
    const response = await fetch(SERVICES_URL, {
        headers: { accept: "application/json" },
        cache: "no-store",
    });
    if (!response.ok) return [];

    const payload: unknown = await response.json();
    if (!Array.isArray(payload)) return [];

    const services: AppointmentService[] = [];
    for (const entry of payload) {
        const raw = (entry as { appointmentService?: RawService })?.appointmentService;
        if (!raw) continue;
        const service = shape(raw);
        if (service) services.push(service);
    }
    return services;
}

/** The services, held for an hour. Prices change a few times a year. */
export const getAppointmentServices = unstable_cache(
    readAppointments,
    ["momence-appointment-services"],
    { revalidate: MOMENCE_APPOINTMENTS_TTL_SECONDS },
);
