"use client";

/* ************************************************************
                        NOTES
   Private, duet and semi-private bookings.

   Appointments work differently from classes. A class is a
   fixed slot anyone can take; an appointment is a negotiation
   with one teacher's diary. Momence publishes no read-only
   service for that diary, so there is nothing to rebuild from
   and this is Momence's own booker, embedded.

   It is the embed Momence documents, including the height
   messages: the frame has no scrollbar of its own and grows
   as the booking moves from service to time to details.

   We check where a height message came from before acting on
   it. Momence's own snippet does not, and any page on the
   internet can post a message into this window.

   The frame is sandboxed to what a booker needs. It is left
   same-origin to Momence so their sign-in and card step work.
************************************************************ */

import { useEffect, useRef, useState } from "react";
import { MOMENCE_APPOINTMENTS_URL, MOMENCE_HOST_ID } from "@/config/momence";

const MESSAGE_TYPE = `iframe_appointments_${MOMENCE_HOST_ID}_resize`;
const TRUSTED_ORIGINS = ["https://momence.com", "https://www.momence.com"];

/** Tall enough that the first step is never cut off before the first message. */
const OPENING_HEIGHT = 720;

export default function AppointmentsEmbed() {
    const frameRef = useRef<HTMLIFrameElement>(null);
    const [height, setHeight] = useState(OPENING_HEIGHT);

    useEffect(() => {
        function onMessage(event: MessageEvent) {
            if (!TRUSTED_ORIGINS.includes(event.origin)) return;
            if (event.source !== frameRef.current?.contentWindow) return;

            const data = event.data as { type?: unknown; height?: unknown } | null;
            if (typeof data?.type !== "string" || !data.type.includes(MESSAGE_TYPE)) return;

            const next = Number(data.height);
            if (!Number.isFinite(next) || next <= 0) return;

            setHeight(Math.max(next, 320));
        }

        window.addEventListener("message", onMessage);
        return () => window.removeEventListener("message", onMessage);
    }, []);

    return (
        <div style={{ background: "var(--tbm-cream)" }}>
            <div className="tbm-wrap" style={{ paddingTop: 40, paddingBottom: 72 }}>
                <iframe
                    ref={frameRef}
                    src={MOMENCE_APPOINTMENTS_URL}
                    title="Book an appointment with The Body Method"
                    scrolling="no"
                    allow="payment"
                    sandbox="allow-scripts allow-forms allow-same-origin allow-popups allow-popups-to-escape-sandbox allow-top-navigation-by-user-activation"
                    style={{
                        width: "100%",
                        height,
                        border: 0,
                        display: "block",
                        background: "transparent",
                    }}
                />
            </div>
        </div>
    );
}
