/* ************************************************************
                        NOTES
   The shape every legal page shares.

   Terms + Policies, Privacy + Copyright and the Disclaimer are
   all the same thing: a forest band, an intro, an optional jump
   list, then a run of anchored sections of long-form copy. One
   shape means one renderer and one editor, so the three pages
   cannot drift apart in how they look or how they are edited.

   The copy itself is Sarah's, carried across from the previous
   site word for word. Everything on these pages is editable at
   /admin/terms-policies, /admin/privacy-copyright and
   /admin/disclaimer.
************************************************************ */

import type { BandHeroContent } from "@/components/core/PageHero";

export type LegalSection = {
    /**
     * The anchor this section answers to, so /terms-policies
     * #attendance-cancellations keeps working. Old links from the
     * Squarespace site point at these, so changing one breaks an
     * inbound link.
     */
    id: string;
    /** Shown in the jump list. Blank keeps the section out of it. */
    navLabel: string;
    /** Blank renders no heading, for a section that just runs on. */
    heading: string;
    /** An emphasised line between the heading and the body. Optional. */
    lede: string;
    /** The section's copy, as rich text. */
    body: string;
};

export type LegalContent = {
    hero: BandHeroContent;
    /** Rich text above the jump list. Optional. */
    intro: string;
    /** Blank hides the jump list however many sections carry a label. */
    jumpToLabel: string;
    sections: LegalSection[];
    /** A closing note, e.g. when the terms were last reviewed. Optional. */
    footnote: string;
};

export type LegalPageProps = {
    slug: string;
    title: string;
    description: string;
    content: LegalContent;
};
