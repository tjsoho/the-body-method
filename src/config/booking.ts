/* ************************************************************
                        NOTES
   Where booking happens.

   The studio's public Momence page, which carries the class
   schedule, appointment booking and every membership and class
   pack.

   The header BOOK button no longer comes here. It goes to
   /timetable, which carries the same schedule and the same passes
   in our own design and hands off to Momence at the checkout. The
   other "book", "start your 21 days" and "see pricing" buttons
   across the site still point here.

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
