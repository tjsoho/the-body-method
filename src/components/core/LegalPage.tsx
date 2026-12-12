/* ************************************************************
                        NOTES
   The renderer the three legal pages share.

   Forest band at the top, then an optional intro and jump list,
   then every section in the site's own two-column rhythm: the
   heading in the left five columns, the copy in the right six,
   so the text column stays in one place all the way down a long
   document.

   Each section carries the anchor id old inbound links point at,
   and sits a little below the sticky header when jumped to.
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

export default function LegalPage({ content }: { content: LegalContent }) {
    const { hero, intro, jumpToLabel, sections, footnote } = content;

    const jumpTo = sections.filter(
        (section) => section.navLabel.trim() && section.id.trim(),
    );
    const showJumpTo = Boolean(jumpToLabel.trim()) && jumpTo.length > 0;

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

            {/* ============ INTRO + JUMP LIST ============ */}
            {(intro.trim() || showJumpTo) && (
                <section style={{ paddingTop: 64, paddingBottom: 8 }}>
                    <div
                        className="tbm-wrap tbm-g12"
                        style={{ rowGap: 40, alignItems: "start" }}
                    >
                        {showJumpTo && (
                            <Reveal amount={0.3} className="tbm-c-l5">
                                <nav aria-label="On this page">
                                    <p
                                        className="tbm-lbl"
                                        style={{
                                            margin: 0,
                                            paddingBottom: 16,
                                            color: "var(--tbm-bronze-label)",
                                            fontSize: 13,
                                        }}
                                    >
                                        {jumpToLabel}
                                    </p>
                                    <ul
                                        style={{
                                            margin: 0,
                                            padding: 0,
                                            listStyle: "none",
                                            display: "flex",
                                            flexDirection: "column",
                                            gap: 10,
                                            borderTop:
                                                "1px solid var(--tbm-rule)",
                                            paddingTop: 16,
                                        }}
                                    >
                                        {jumpTo.map((section) => (
                                            <li key={section.id}>
                                                <a
                                                    href={`#${section.id}`}
                                                    className="tbm-lbl"
                                                    style={{
                                                        fontSize: 12,
                                                        color: "var(--tbm-text-muted)",
                                                        textDecoration: "none",
                                                        minHeight: 0,
                                                    }}
                                                >
                                                    {section.navLabel}
                                                </a>
                                            </li>
                                        ))}
                                    </ul>
                                </nav>
                            </Reveal>
                        )}

                        {intro.trim() && (
                            <Reveal
                                amount={0.3}
                                delay={0.08}
                                className={showJumpTo ? "tbm-c-r" : "tbm-c-l7"}
                            >
                                <RichText
                                    className="tbm-rich"
                                    value={intro}
                                    style={BODY_STYLE}
                                />
                            </Reveal>
                        )}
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
                                    <Reveal amount={0.2} delay={0.12}>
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
                        <Reveal amount={0.3} className="tbm-c-l7">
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
