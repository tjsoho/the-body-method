"use client";

/* ************************************************************
                        NOTES
   One class on the timetable.

   The row carries everything someone decides on without having
   to open anything: the time, what it is, who is teaching, which
   studio, how many spots are left and what a drop-in costs. The
   class description is the one thing that would make the row too
   tall, so it sits behind a toggle.

   The book button leaves for Momence, where the account, the
   pass and the card live. It opens in a new tab so nobody loses
   their place in the timetable, and it says so out loud for a
   screen reader.
************************************************************ */

import Image from "next/image";
import { useId, useState } from "react";
import type { TimetableSession } from "@/lib/momence";
import {
    formatDuration,
    formatPrice,
    formatTime,
} from "./format";

/* ============ SPOTS ============ */

/** Nothing, "3 spots left", "Full" or "Waitlist". */
function spotsLabel(session: TimetableSession): { text: string; urgent: boolean } | null {
    if (session.isCancelled) return { text: "Cancelled", urgent: true };
    if (session.isFull) {
        return session.waitlistOpen
            ? { text: "Waitlist", urgent: true }
            : { text: "Full", urgent: true };
    }
    if (session.spotsLeft === null) return null;
    if (session.spotsLeft <= 3) {
        return {
            text: session.spotsLeft === 1 ? "1 spot left" : `${session.spotsLeft} spots left`,
            urgent: true,
        };
    }
    return { text: `${session.spotsLeft} spots`, urgent: false };
}

function buttonLabel(session: TimetableSession): string {
    if (session.isCancelled) return "Cancelled";
    if (session.isFull) return session.waitlistOpen ? "Join waitlist" : "Full";
    return "Book";
}

/* ============ THE ROW ============ */

export default function SessionRow({ session }: { session: TimetableSession }) {
    const [open, setOpen] = useState(false);
    const descriptionId = useId();

    const spots = spotsLabel(session);
    const price = formatPrice(session.price);
    const unavailable = session.isCancelled || (session.isFull && !session.waitlistOpen);

    return (
        <li className="tbm-tt-row">
            {/* ---- time ---- */}
            <div className="tbm-tt-time">
                <span style={{ fontSize: 17, fontWeight: 500, color: "var(--tbm-ink)" }}>
                    {formatTime(session.startsAt)}
                </span>
                <span
                    className="tbm-lbl"
                    style={{ color: "var(--tbm-text-subtle)", letterSpacing: "0.08em" }}
                >
                    {formatDuration(session.durationMinutes)}
                </span>
            </div>

            {/* ---- what and who ---- */}
            <div className="tbm-tt-what">
                {/* The studio sets one photo per class type in Momence, so
                    these are the studio's own pictures rather than stock.
                    alt is empty on purpose: the class name sits right
                    beside it, and repeating it only makes a screen reader
                    say everything twice. */}
                {session.image ? (
                    <Image
                        className="tbm-tt-thumb"
                        src={session.image}
                        alt=""
                        /* 144 is the 72px box at 2x. No sizes prop: on a
                           fixed-width image Next reads one as a signal to
                           build the whole device-width srcset, and the
                           browser then pulls a 3840px version of a
                           thumbnail. */
                        width={144}
                        height={144}
                        style={
                            session.isCancelled
                                ? { filter: "grayscale(1)", opacity: 0.5 }
                                : undefined
                        }
                    />
                ) : null}

                <div className="tbm-tt-whattext">
                <h3
                    style={{
                        margin: 0,
                        fontSize: "clamp(19px, 1.6vw, 22px)",
                        fontWeight: 400,
                        lineHeight: 1.25,
                        color: "var(--tbm-ink)",
                        textDecoration: session.isCancelled ? "line-through" : "none",
                    }}
                >
                    {session.name}
                </h3>

                <p
                    style={{
                        margin: "6px 0 0",
                        fontSize: 15,
                        lineHeight: 1.5,
                        color: "var(--tbm-text-muted)",
                    }}
                >
                    {session.teacher}
                    {session.teacher && session.studio ? " · " : ""}
                    {session.studio}
                </p>

                {session.description ? (
                    <>
                        <button
                            type="button"
                            className="tbm-tt-more"
                            aria-expanded={open}
                            aria-controls={descriptionId}
                            onClick={() => setOpen((was) => !was)}
                        >
                            {open ? "Hide details" : "About this class"}
                        </button>
                        {open ? (
                            <p id={descriptionId} className="tbm-tt-desc">
                                {session.description}
                            </p>
                        ) : null}
                    </>
                ) : null}
                </div>
            </div>

            {/* ---- spots and price ---- */}
            <div className="tbm-tt-meta">
                {spots ? (
                    <span
                        className="tbm-lbl"
                        style={{
                            color: spots.urgent
                                ? "var(--tbm-bronze-label)"
                                : "var(--tbm-text-subtle)",
                        }}
                    >
                        {spots.text}
                    </span>
                ) : null}
                {price ? (
                    <span style={{ fontSize: 16, color: "var(--tbm-text-body)" }}>{price}</span>
                ) : null}
            </div>

            {/* ---- book ---- */}
            <div className="tbm-tt-cta">
                {unavailable ? (
                    <span
                        className="tbm-btn"
                        aria-disabled="true"
                        style={{
                            width: "100%",
                            border: "1px solid var(--tbm-rule)",
                            color: "var(--tbm-text-subtle)",
                            cursor: "not-allowed",
                        }}
                    >
                        {buttonLabel(session)}
                    </span>
                ) : (
                    <a
                        className="tbm-btn"
                        href={session.bookingUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        style={{
                            width: "100%",
                            background: session.isFull ? "transparent" : "var(--tbm-ink)",
                            border: session.isFull ? "1px solid var(--tbm-ink)" : "none",
                            color: session.isFull ? "var(--tbm-ink)" : "#f4f2ed",
                        }}
                    >
                        {buttonLabel(session)}
                        <span className="tbm-sr-only">
                            {` ${session.name} at ${formatTime(session.startsAt)}, opens in a new tab`}
                        </span>
                    </a>
                )}
            </div>
        </li>
    );
}
