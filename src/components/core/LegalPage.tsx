/* ************************************************************
                        NOTES
   The renderer the three legal pages share.

   Forest band at the top, then an optional intro, then every
   section in the site's own two-column rhythm: the heading in the
   left five columns, the copy in the right six, so the text column
   stays in one place all the way down a long document.

   Each section still carries the anchor id old inbound links point
   at, such as /terms-policies#attendance-cancellations, and sits a
   little below the sticky header when jumped to. The page no longer
   lists those anchors. A jump list is worth its space over a handful
   of destinations, and these documents have ten.

   Copy comes through RichText, which sets margin: 0 on every
   paragraph it emits. An inline style outranks a stylesheet, so the
   paragraph spacing has to come from the container. That is what the
   flex column and gap on each Reveal below are doing. Take them away
   and a blank line in the editor renders no differently from a line
   break, which is how twenty paragraphs of privacy policy ended up
   in one unbroken slab.
************************************************************ */

import Reveal from "@/components/motion/Reveal";
import RichText from "@/components/core/RichText";
import { BandHero } from "@/components/core/PageHero";
import type { LegalContent } from "@/config/legal";

/** Headings, ledes and body copy all read at this measure. */
const BODY_STYLE = {
    fontSize: 17,
    lineHeight: 1.75,
    color: "var(--tbm-text-body)",
} as const;

/**
 * What puts air between paragraphs. RichText emits each one with an
 * inline margin of 0, which no stylesheet can outrank, so the gap has
 * to come from the parent.
 */
const PROSE_STACK = {
    display: "flex",
    flexDirection: "column",
    gap: 18,
} as const;

export default function LegalPage({ content }: { content: LegalContent }) {
    const { hero, intro, sections, footnote } = content;

    /**
     * Headings sit in the left five columns and the copy in the right six,
     * which is the rhythm the rest of the site reads in. A page with no
     * headings at all would leave that left half empty the whole way down,
     * so its copy runs across the left of the grid instead.
     */
    const hasHeadings = sections.some((section) => section.heading.trim());
    const bodyColumn = hasHeadings ? "tbm-c-r" : "tbm-c-l7";

    return (
        <div
            style={{
                background: "var(--tbm-cream)",
                color: "var(--tbm-ink)",
                fontFamily: "var(--font-lora)",
            }}
        >
            <BandHero content={hero} />

            {/* ============ INTRO ============ */}
            {intro.trim() && (
                <section style={{ paddingTop: 64, paddingBottom: 8 }}>
                    <div className="tbm-wrap tbm-g12">
                        <Reveal
                            amount={0.3}
                            className="tbm-c-l7"
                            style={PROSE_STACK}
                        >
                            <RichText
                                className="tbm-rich"
                                value={intro}
                                style={BODY_STYLE}
                            />
                        </Reveal>
                    </div>
                </section>
            )}

            {/* ============ SECTIONS ============ */}
            <section style={{ paddingTop: 48, paddingBottom: 75 }}>
                <div className="tbm-wrap tbm-g12">
                    {sections.map((section, index) => (
                        <div
                            key={section.id || index}
                            id={section.id || undefined}
                            className="tbm-c-all tbm-g12"
                            style={{
                                rowGap: 20,
                                alignItems: "start",
                                paddingTop: index === 0 ? 0 : 56,
                                scrollMarginTop: 105,
                            }}
                        >
                            {section.heading.trim() && (
                                <Reveal amount={0.3} className="tbm-c-l5">
                                    <h2
                                        style={{
                                            margin: 0,
                                            paddingTop: 20,
                                            fontWeight: 400,
                                            fontSize: "clamp(24px, 2.4vw, 32px)",
                                            lineHeight: 1.2,
                                            letterSpacing: "-.01em",
                                            borderTop:
                                                "1px solid var(--tbm-rule)",
                                            paddingRight: 24,
                                        }}
                                    >
                                        {section.heading}
                                    </h2>
                                </Reveal>
                            )}

                            <div
                                className={bodyColumn}
                                style={{
                                    display: "flex",
                                    flexDirection: "column",
                                    gap: 18,
                                }}
                            >
                                {section.lede.trim() && (
                                    <Reveal amount={0.3} delay={0.08}>
                                        <p
                                            style={{
                                                margin: 0,
                                                fontSize: 19,
                                                lineHeight: 1.55,
                                                fontWeight: 500,
                                                color: "var(--tbm-ink)",
                                            }}
                                        >
                                            {section.lede}
                                        </p>
                                    </Reveal>
                                )}
                                {section.body.trim() && (
                                    <Reveal
                                        amount={0.2}
                                        delay={0.12}
                                        style={PROSE_STACK}
                                    >
                                        <RichText
                                            className="tbm-rich"
                                            value={section.body}
                                            style={BODY_STYLE}
                                        />
                                    </Reveal>
                                )}
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            {/* ============ FOOTNOTE ============ */}
            {footnote.trim() && (
                <section
                    style={{
                        background: "var(--tbm-sand)",
                        paddingTop: 56,
                        paddingBottom: 56,
                    }}
                >
                    <div className="tbm-wrap tbm-g12">
                        <Reveal
                            amount={0.3}
                            className="tbm-c-l7"
                            style={PROSE_STACK}
                        >
                            <RichText
                                className="tbm-rich"
                                value={footnote}
                                style={{
                                    fontSize: 15,
                                    lineHeight: 1.7,
                                    color: "var(--tbm-text-muted)",
                                }}
                            />
                        </Reveal>
                    </div>
                </section>
            )}
        </div>
    );
}
