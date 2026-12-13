/* ************************************************************
                        NOTES
   Formatting, so the timetable reads the same everywhere.

   Every time on this page is a studio time. A member in Sydney
   in October must still see the Brisbane clock, or they turn up
   an hour out, so none of these use the browser's own timezone.
************************************************************ */

import { MOMENCE_TIME_ZONE } from "@/config/momence";

const TIME = new Intl.DateTimeFormat("en-AU", {
    timeZone: MOMENCE_TIME_ZONE,
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
});

const WEEKDAY = new Intl.DateTimeFormat("en-AU", {
    timeZone: MOMENCE_TIME_ZONE,
    weekday: "short",
});

const DAY_NUMBER = new Intl.DateTimeFormat("en-AU", {
    timeZone: MOMENCE_TIME_ZONE,
    day: "numeric",
});

const MONTH = new Intl.DateTimeFormat("en-AU", {
    timeZone: MOMENCE_TIME_ZONE,
    month: "short",
});

const LONG_DAY = new Intl.DateTimeFormat("en-AU", {
    timeZone: MOMENCE_TIME_ZONE,
    weekday: "long",
    day: "numeric",
    month: "long",
});

/** A day key, "2026-12-13", read as midday so no format can slip a day. */
function middayOf(dayKey: string): Date {
    return new Date(`${dayKey}T12:00:00+10:00`);
}

/** "6:15 am" */
export function formatTime(iso: string): string {
    return TIME.format(new Date(iso)).toLowerCase();
}

/** "SAT" */
export function formatWeekday(dayKey: string): string {
    return WEEKDAY.format(middayOf(dayKey)).toUpperCase();
}

/** "13" */
export function formatDayNumber(dayKey: string): string {
    return DAY_NUMBER.format(middayOf(dayKey));
}

/** "DEC" */
export function formatMonth(dayKey: string): string {
    return MONTH.format(middayOf(dayKey)).toUpperCase();
}

/** "Saturday 13 December" */
export function formatLongDay(dayKey: string): string {
    return LONG_DAY.format(middayOf(dayKey));
}

/** "$39", or "Free", or an empty string when there is no price to show. */
export function formatPrice(price: number | null): string {
    if (price === null) return "";
    if (price === 0) return "Free";
    return `$${price.toFixed(Number.isInteger(price) ? 0 : 2)}`;
}

/** "60 min" */
export function formatDuration(minutes: number): string {
    return minutes > 0 ? `${minutes} min` : "";
}
