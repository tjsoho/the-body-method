"use client";

/* ************************************************************
                        NOTES
   Sarah's bio on /our-people, with a Read more.

   Eight paragraphs run about twice the height of her photograph
   beside them. The studio asked for the fold to sit after the
   line her philosophy ends on, "great movement starts with
   genuinely caring for the person in front of you", which is the
   third paragraph.

   So: three paragraphs, then a Read more. The rest stay in the
   DOM behind the `hidden` attribute rather than being unmounted,
   so Google still reads the whole bio and a find-on-page is the
   only thing that misses it.

   VISIBLE is a count rather than a search for that sentence. If
   Sarah rewrites the bio in the admin, a count still cuts
   somewhere sensible; a search would cut nowhere at all.
************************************************************ */

import { useId, useState } from "react";
import RichText from "@/components/core/RichText";

/** Paragraphs shown before the fold. */
const VISIBLE = 3;

const BODY_STYLE = {
    fontSize: 18,
    lineHeight: 1.7,
    color: "var(--tbm-text-body)",
} as const;

export default function OwnerBio({ paragraphs }: { paragraphs: string[] }) {
    const [open, setOpen] = useState(false);
    const restId = useId();

    const first = paragraphs.slice(0, VISIBLE);
    const rest = paragraphs.slice(VISIBLE);

    return (
        <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
            {first.map((para, i) => (
                <RichText
                    key={i}
                    className="tbm-rich"
                    value={para}
                    style={BODY_STYLE}
                />
            ))}

            {rest.length > 0 && (
                <>
                    <div
                        id={restId}
                        hidden={!open}
                        style={{
                            display: open ? "flex" : undefined,
                            flexDirection: "column",
                            gap: 18,
                        }}
                    >
                        {rest.map((para, i) => (
                            <RichText
                                key={i}
                                className="tbm-rich"
                                value={para}
                                style={BODY_STYLE}
                            />
                        ))}
                    </div>

                    <button
                        type="button"
                        className="tbm-lnk"
                        onClick={() => setOpen((was) => !was)}
                        aria-expanded={open}
                        aria-controls={restId}
                        style={{
                            alignSelf: "start",
                            background: "none",
                            border: 0,
                            padding: 0,
                            cursor: "pointer",
                            color: "inherit",
                            font: "inherit",
                        }}
                    >
                        {open ? "Read less" : "Read more"}
                    </button>
                </>
            )}
        </div>
    );
}
