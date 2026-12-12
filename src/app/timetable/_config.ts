/* ************************************************************
   /timetable content shape and fallback copy.

   Only the wording lives here. The classes themselves come
   from Momence at request time and are not editable copy.
************************************************************ */

import type { BandHeroContent } from "@/components/core/PageHero";

export type PassPrompt = {
    heading: string;
    body: string;
    primaryLabel: string;
    primaryHref: string;
    secondaryLabel: string;
    secondaryHref: string;
};

export type TimetableContent = {
    hero: BandHeroContent;
    intro: string;
    passes: PassPrompt;
};

export type TimetablePageProps = {
    slug: string;
    title: string;
    description: string;
    content: TimetableContent;
};

export const TIMETABLE_SLUG = "timetable";

/** Two weeks is as far ahead as anyone plans a Pilates class. */
export const TIMETABLE_DAYS = 14;

export const timetableFallbackData: TimetablePageProps = {
    slug: TIMETABLE_SLUG,
    title: "Timetable | The Body Method",
    description:
        "See every Reformer, mat Pilates, yoga and barre class at The Body Method's Tugun Beach and Cornerstone studios, and book your spot.",
    content: {
        hero: {
            heading: "Timetable",
            lines: [],
            emphasisLine: "",
        },
        intro: "Every class at both studios, two weeks ahead. Passes and memberships are below, then the schedule. Booking finishes on Momence, which is where your account and your pass already live.",
        passes: {
            heading: "Not sure where to start?",
            body: "Most people begin with the 21 day immersion and work out which teachers and class styles suit them. If you would rather be shown the ropes one to one first, book a private and we will build from there.",
            primaryLabel: "SEE THE PASSES",
            primaryHref: "#passes",
            secondaryLabel: "ASK US A QUESTION",
            secondaryHref: "/contact",
        },
    },
};
