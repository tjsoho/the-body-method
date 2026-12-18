/* ************************************************************
   TBM Home — Hero.

   Full-width photo (will be replaced with a 16:9 desktop + 9:16 mobile
   video loop once the shoot is finished). Dark double-gradient from the
   left and bottom so the headline + body copy pass WCAG AA on top of
   any photo in the final set. Content comes from `content.hero` (CMS)
   with fallbacks from _config.ts.

   The bar and button on the right control the film. They used to be
   drawn and wired to nothing, which read to the studio as three lines
   and a pause sign that did not do anything. They now do: the button
   stops and starts the film, the bar tracks where the loop is up to,
   and the whole block is left out when the hero is a photograph,
   because there is nothing to pause.
************************************************************ */

"use client";

import { useEffect, useState } from "react";
import type { CSSProperties } from "react";
import Link from "next/link";
import { externalLinkProps } from "@/utils/links";
import { motion } from "framer-motion";
import type { HeroContent } from "@/app/_config";
import HeroBackdrop from "@/components/core/HeroBackdrop";

const EASE = [0.22, 0.61, 0.36, 1] as const;

export default function Hero({ content }: { content: HeroContent }) {
    const desktopVideo = content.videoDesktopUrl?.trim() || "";
    const mobileVideo = content.videoMobileUrl?.trim() || "";
    const hasVideo = Boolean(desktopVideo || mobileVideo);

    const [paused, setPaused] = useState(false);
    const [progress, setProgress] = useState(0);

    /* Anyone who has asked their system to cut down on motion gets the
       film held on its first frame rather than looping at them. The
       button is right there to start it. */
    useEffect(() => {
        const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
        if (mq.matches) setPaused(true);
    }, []);

    const backdropStyle: CSSProperties = {
        position: "absolute",
        inset: 0,
        width: "100%",
        height: "100%",
        objectFit: "cover",
        objectPosition: content.imageFocus,
    };

    return (
        <section
            className="tbm-hero-full"
            style={{
                position: "relative",
                /* Height comes from .tbm-hero-full in globals.css, which
                   needs two declarations for the fallback and so cannot be
                   written inline. */
                marginTop: -85,
                paddingTop: 85,
                color: "#f4f2ed",
                display: "flex",
                flexDirection: "column",
                overflow: "hidden",
            }}
        >
            {/* Backdrop. The film plays where the client has supplied
                one for this breakpoint, and the still stands in where
                they have not. The still is never wasted: it is the
                poster, so the frame is filled before the first video
                byte lands.

                With no film at all the still gets an ambient Ken-Burns
                pan instead. 24s cycle, scale 1.02 to 1.08. */}
            {hasVideo ? (
                <HeroBackdrop
                    desktopVideo={desktopVideo}
                    mobileVideo={mobileVideo}
                    poster={content.fallbackImage}
                    alt={content.fallbackImageAlt}
                    style={backdropStyle}
                    paused={paused}
                    onProgress={setProgress}
                />
            ) : (
                <motion.img
                    src={content.fallbackImage}
                    alt={content.fallbackImageAlt}
                    initial={{ scale: 1.02 }}
                    animate={{ scale: 1.08 }}
                    transition={{
                        duration: 24,
                        ease: "linear",
                        repeat: Infinity,
                        repeatType: "reverse",
                    }}
                    style={{ ...backdropStyle, transformOrigin: "center center" }}
                />
            )}

            {/* A pool of shade behind the copy, and nothing over the
                rest of the frame. The film swings from very dark to
                near-white across the loop, so bare was not survivable:
                at 20s the copy measured 1.2:1. See .tbm-hero-pool. */}
            <div
                aria-hidden="true"
                className="tbm-hero-pool"
                style={{ position: "absolute", inset: 0 }}
            />

            <div
                className="tbm-wrap tbm-g12 tbm-hero-copy tbm-hero-ink"
                style={{
                    position: "relative",
                    /* Fill what the backdrop leaves and centre the copy
                       in it, so the block sits mid-left rather than on
                       the floor. The margin and padding that decide where
                       the centre falls live in .tbm-hero-copy, since they
                       change below 900px. */
                    flex: 1,
                    alignItems: "center",
                    rowGap: 32,
                }}
            >
                <div
                    className="tbm-c-l7"
                    style={{
                        display: "flex",
                        flexDirection: "column",
                        gap: 24,
                    }}
                >
                    <motion.h1
                        initial={{ opacity: 0, y: 32, filter: "blur(8px)" }}
                        animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                        transition={{ duration: 0.75, ease: EASE, delay: 0.08 }}
                        style={{
                            margin: 0,
                            fontWeight: 400,
                            fontSize: "clamp(42px, 5.4vw, 80px)",
                            lineHeight: 1.04,
                            letterSpacing: "-.015em",
                            textWrap: "balance",
                            fontFamily: "var(--font-lora)",
                        }}
                    >
                        {content.heading}
                    </motion.h1>
                    <motion.p
                        initial={{ opacity: 0, y: 18 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, ease: EASE, delay: 0.26 }}
                        style={{
                            margin: 0,
                            fontSize: 21,
                            lineHeight: 1.5,
                            maxWidth: "34em",
                            fontStyle: "italic",
                            color: "#f4f2ed",
                            fontFamily: "var(--font-lora)",
                        }}
                    >
                        {content.italicSubheading}
                    </motion.p>
                    <motion.p
                        initial={{ opacity: 0, y: 14 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, ease: EASE, delay: 0.36 }}
                        style={{
                            margin: 0,
                            fontSize: 17,
                            lineHeight: 1.6,
                            maxWidth: "34em",
                            color: "#ece9e2",
                            fontFamily: "var(--font-lora)",
                        }}
                    >
                        {content.body}
                    </motion.p>
                    <motion.div
                        initial={{ opacity: 0, y: 12 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, ease: EASE, delay: 0.46 }}
                        className="tbm-hero-ctas"
                        style={{
                            display: "flex",
                            gap: 16,
                            flexWrap: "wrap",
                            paddingTop: 8,
                        }}
                    >
                        <Link
                            href={content.primaryCta.href}
                            {...externalLinkProps(content.primaryCta.href)}
                            className="tbm-btn tbm-hero-cta"
                            style={{ background: "#f4f2ed", color: "#1b2518" }}
                        >
                            {content.primaryCta.label}
                        </Link>
                        <Link
                            href={content.secondaryCta.href}
                            {...externalLinkProps(content.secondaryCta.href)}
                            className="tbm-btn tbm-hero-cta"
                            style={{
                                color: "#f4f2ed",
                                border: "1px solid rgba(244,242,237,.7)",
                            }}
                        >
                            {content.secondaryCta.label}
                        </Link>
                    </motion.div>
                </div>

                {/* The film's own controls. No film, no controls. */}
                {hasVideo ? (
                    <div
                        className="tbm-hide-sm"
                        style={{
                            gridColumn: "10 / 13",
                            /* Stays on the floor of the hero even though the
                               copy beside it is centred. */
                            alignSelf: "end",
                            display: "flex",
                            alignItems: "center",
                            gap: 16,
                            height: 48,
                        }}
                    >
                        {/* One bar, filling as the loop runs. It was three
                            fixed segments, which promised three films. */}
                        <div
                            style={{
                                flex: 1,
                                height: 2,
                                background: "rgba(244,242,237,.3)",
                            }}
                            role="progressbar"
                            aria-label="Film position"
                            aria-valuemin={0}
                            aria-valuemax={100}
                            aria-valuenow={Math.round(progress * 100)}
                        >
                            <div
                                style={{
                                    width: `${Math.min(100, progress * 100)}%`,
                                    height: "100%",
                                    background: "#f4f2ed",
                                    /* No transition: timeupdate already
                                       fires about four times a second, and
                                       easing on top of that reads as lag. */
                                }}
                            />
                        </div>
                        <button
                            type="button"
                            onClick={() => setPaused((was) => !was)}
                            aria-label={paused ? "Play film" : "Pause film"}
                            style={{
                                width: 44,
                                height: 44,
                                borderRadius: "50%",
                                border: "1px solid rgba(244,242,237,.6)",
                                background: "transparent",
                                color: "#f4f2ed",
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "center",
                                cursor: "pointer",
                                flex: "0 0 auto",
                            }}
                        >
                            {paused ? (
                                <svg
                                    width="12"
                                    height="14"
                                    viewBox="0 0 12 14"
                                    fill="currentColor"
                                    aria-hidden="true"
                                >
                                    <path d="M2 1 L11 7 L2 13 Z" />
                                </svg>
                            ) : (
                                <svg
                                    width="12"
                                    height="14"
                                    viewBox="0 0 12 14"
                                    fill="none"
                                    stroke="currentColor"
                                    strokeWidth="1.6"
                                    aria-hidden="true"
                                >
                                    <line x1="3" y1="1" x2="3" y2="13" />
                                    <line x1="9" y1="1" x2="9" y2="13" />
                                </svg>
                            )}
                        </button>
                    </div>
                ) : null}
            </div>
        </section>
    );
}
