"use client";

/* ************************************************************
                        NOTES
   The thing behind a hero: the client's film where there is one,
   the photograph where there is not.

   The film comes in two cuts, 16:9 and 9:16, and only one of them
   should ever be fetched. Rendering both and hiding one with CSS
   is what the home hero used to do, and it cost every phone a
   5MB download it then painted over. So the breakpoint is read
   here instead and a single <video> is rendered.

   Before hydration, and for anyone without JavaScript, this is
   the photograph. That is also the poster, so the swap is to the
   same frame the visitor is already looking at.

   The film plays on its own and has no visible control. It stops
   only for someone who has asked their system to cut down on
   motion, which the hero reads, so `paused` arrives as a prop
   rather than being state in here.
************************************************************ */

import { useEffect, useRef, useState } from "react";
import type { CSSProperties } from "react";

const MOBILE = "(max-width: 900px)";

export default function HeroBackdrop({
    desktopVideo,
    mobileVideo,
    poster,
    alt,
    style,
    paused = false,
}: {
    desktopVideo?: string;
    mobileVideo?: string;
    poster: string;
    alt: string;
    style: CSSProperties;
    paused?: boolean;
}) {
    // null until we know, so the server and the first client paint agree.
    const [isMobile, setIsMobile] = useState<boolean | null>(null);
    const videoRef = useRef<HTMLVideoElement>(null);

    useEffect(() => {
        const mq = window.matchMedia(MOBILE);
        const read = () => setIsMobile(mq.matches);
        read();
        mq.addEventListener("change", read);
        return () => mq.removeEventListener("change", read);
    }, []);

    /* The button is the source of truth, not the element. Chrome
       rejects play() if it lands while the tab is hidden or the
       element is mid-load, and an unhandled rejection in here would
       surface as a console error on a page that is otherwise fine. */
    useEffect(() => {
        const video = videoRef.current;
        if (!video) return;
        if (paused) {
            video.pause();
        } else {
            void video.play().catch(() => {});
        }
    }, [paused]);

    const src =
        isMobile === null
            ? ""
            : (isMobile ? mobileVideo : desktopVideo)?.trim() ||
              // One cut only? Use it at both sizes rather than nothing.
              (desktopVideo || mobileVideo || "").trim();

    if (!src) {
        return (
            // eslint-disable-next-line @next/next/no-img-element
            <img
                src={poster}
                alt={alt}
                style={style}
                fetchPriority="high"
                decoding="async"
            />
        );
    }

    return (
        <video
            key={src}
            ref={videoRef}
            src={src}
            poster={poster}
            autoPlay
            muted
            loop
            playsInline
            aria-label={alt}
            style={style}
        />
    );
}
