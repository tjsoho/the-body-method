/* ************************************************************
   /studios content shape and fallback copy.

   The comparison is one list of rows, each carrying a value per
   studio. Keeping it that way means a row can be added or a
   studio renamed without touching the page, and the mobile
   reflow still pairs the right value with the right studio.
************************************************************ */

import type { PhotoHeroContent } from "@/components/core/PageHero";
import {
    HERO_VIDEO_DESKTOP,
    HERO_VIDEO_MOBILE,
} from "@/config/hero-video";

export type Cta = { label: string; href: string };

export type StudioSummary = {
    id: string;
    name: string;
    href: string;
    image: string;
    imageAlt: string;
    imageFocus: string;
    /* The button at the foot of the studio's column. The whole card
       has always been a link, but nothing said so, so people read the
       two columns as a comparison table and stopped there.

       It is optional and falls back to "Explore <name>" because the
       stored copy of this page predates the field, and a stored array
       replaces the one in here rather than merging with it. Deriving
       the label from the name means the button reads correctly on the
       live site today, without an edit in the admin. */
    ctaLabel?: string;
};

/** The button label for a studio, when the admin has not set one. */
export function studioCtaLabel(studio: StudioSummary): string {
    return studio.ctaLabel || `Explore ${studio.name}`;
}

export type ComparisonRow = {
    id: string;
    label: string;
    /** One value per studio, in the same order as `studios`. */
    values: string[];
};

export type StudiosContent = {
    hero: PhotoHeroContent;
    difference: {
        label: string;
        studios: StudioSummary[];
        rows: ComparisonRow[];
    };
    wantBoth: {
        heading: string;
        body: string;
        cta: Cta;
    };
};

export type StudiosPageProps = {
    slug: string;
    title: string;
    description: string;
    content: StudiosContent;
};

export const STUDIOS_SLUG = "studios";

/** The Nov 2026 shoot. Real photography, beside the placeholders. */
const tbm = (file: string) => `/images/tbm/${file}`;

export const studiosFallbackData: StudiosPageProps = {
    slug: STUDIOS_SLUG,
    title: "Studios | The Body Method",
    description:
        "Two studios in Tugun. Tugun Beach for Reformer Pilates, and Cornerstone for Pilates, yoga, barre, yin, meditation and movement.",
    content: {
        hero: {
            heading: "Two studios - One Body Method.",
            lines: [],
            image: tbm("hero-studios.jpg"),
            videoDesktopUrl: HERO_VIDEO_DESKTOP,
            videoMobileUrl: HERO_VIDEO_MOBILE,
            imageAlt: "The studio barre and mirrors with trees through the glass",
            imageFocus: "center 45%",
        },
        difference: {
            label: "The Difference",
            studios: [
                {
                    id: "tugun-beach",
                    name: "Tugun Beach",
                    href: "/studios/tugun-beach",
                    image: tbm("studios-tugun.jpg"),
                    imageAlt:
                        "The Body Method shopfront at Tugun Beach",
                    imageFocus: "center 45%",
                },
                {
                    id: "cornerstone",
                    name: "Cornerstone",
                    href: "/studios/cornerstone",
                    image: tbm("studios-cornerstone.jpg"),
                    imageAlt:
                        "The entrance to the Cornerstone building through the gardens",
                    imageFocus: "center",
                },
            ],
            rows: [
                {
                    id: "feeling",
                    label: "Feeling",
                    values: [
                        "Intimate + personal",
                        "Expansive + community focused",
                    ],
                },
                { id: "size", label: "Size", values: ["Max 6", "Max 18"] },
                {
                    id: "movement",
                    label: "Movement",
                    values: [
                        "Reformer Pilates",
                        "Pilates, yoga, barre, yin, meditation, stretch + movement",
                    ],
                },
                {
                    id: "best-for",
                    label: "Best for",
                    values: [
                        "Attention, technique, confidence, core strength workout",
                        "Variety, routine, energy, core strength + bodyweight training",
                    ],
                },
                { id: "privates", label: "Privates", values: ["Yes", "-"] },
                {
                    id: "community",
                    label: "Community/events",
                    values: ["Some", "Main community hub"],
                },
            ],
        },
        wantBoth: {
            heading: "Want both?",
            body: "Introducing the Dual Membership across both The Body Method Studios.",
            cta: {
                label: "EXPLORE THE DUAL MEMBERSHIP",
                href: "/memberships",
            },
        },
    },
};
