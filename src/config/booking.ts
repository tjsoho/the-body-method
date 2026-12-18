/* ************************************************************
                        NOTES
   Where booking happens.

   The studio's public Momence page, which carries the class
   schedule, appointment booking and every membership and class
   pack.

   Almost nothing points here now. The buttons across the site go
   to /timetable, to the pass list on it, to the appointment
   booker, or straight to the checkout for the product the button
   names. What is left here is member login, on this page and in
   the footer: accounts live in Momence and there is no member
   area on this site.

   An earlier note in this file said there was no deeper link into
   Momence than this page, because its tabs looked like JavaScript
   state rather than addresses. That was wrong. There are real
   addresses for a single session, a single pass, the appointment
   booker and gift cards, and src/config/momence.ts builds them.
   Read docs/MOMENCE.md before assuming a thing cannot be linked
   to.

   Buttons on editable pages take this as their default and can
   be pointed somewhere else per button in the admin panel, so
   the day a particular class or product gets its own Momence
   link, that button can have it without a code change.
************************************************************ */

export const BOOKING_URL = "https://momence.com/u/the-body-method-QJrwuU";

/* ************************************************************
   Where our own pages take people.

   These are the destinations the buttons across the site point
   at now. /timetable carries the schedule, every pass with its
   price, and the appointment booker, all read from Momence, and
   hands off to Momence's checkout at the last step.
************************************************************ */

/** The schedule, with the passes above it. */
export const TIMETABLE_URL = "/timetable";

/** Straight to the pass and membership list on that page. */
export const PASSES_URL = "/timetable#passes";

/** The appointment booker, for privates and duets. */
export const APPOINTMENTS_URL = "/timetable?book=appointments";

/** The schedule, filtered to one kind of class. */
export function timetableForClass(classTypeId: string): string {
    return `/timetable?class=${encodeURIComponent(classTypeId)}`;
}
