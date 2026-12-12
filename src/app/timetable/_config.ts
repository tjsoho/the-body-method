/* ************************************************************
   /timetable content shape and fallback copy.

   Only the wording lives here. The classes themselves come
   from Momence at request time and are not editable copy.
************************************************************ */

import type { BandHeroContent } from "@/components/core/PageHero";
import { BOOKING_URL } from "@/config/booking";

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
        intro: "Every class at both studios, two weeks ahead. Pick a time and we will take you to checkout.",
        passes: {
            heading: "No pass yet?",
            body: "New here? 21 days of unlimited classes across both studios for $99. Already know what you want? Class packs and memberships are on the memberships page.",
            primaryLabel: "START MY 21 DAYS",
            primaryHref: BOOKING_URL,
            secondaryLabel: "SEE MEMBERSHIPS",
            secondaryHref: "/memberships",
        },
    },
};
