/* ************************************************************
                        NOTES
   Private, duet and semi-private sessions.

   This was Momence's own booker in an iframe. It opened on an
   empty dropdown, so someone who had already chosen "private"
   on our site chose it again in a page that looks nothing like
   ours, and it sat clipped because Momence sends no height
   messages for it to grow by.

   So the list is ours and the booking is still theirs. Each
   button opens Momence on that exact service, which is the
   same handover the class rows make.

   We stop at the calendar because that is where Momence's data
   stops being public: there is no read-only service for a
   teacher's diary. What we can show honestly is what the
   studio offers and what it costs.
************************************************************ */

import type { AppointmentService } from "@/lib/momence-appointments";
import { MOMENCE_APPOINTMENTS_URL } from "@/config/momence";

/* The studio approves these rather than the slot being taken on
   the spot, and Momence says so in its own words once you are
   there. Saying it here first means it reads as how the studio
   works, not as something going wrong at checkout. */
const BY_REQUEST_NOTE =
    "These are requests rather than instant bookings. You pick a time that suits you and the studio confirms it with you.";

function priceLabel(service: AppointmentService): string {
    const amount = `$${service.price}`;
    return service.priceNote ? `${amount} ${service.priceNote}` : amount;
}

export default function AppointmentsList({ services }: { services: AppointmentService[] }) {
    /* Momence being unreachable should not leave a blank panel
       with no way through, so their booker is the fallback. */
    if (services.length === 0) {
        return (
            <div style={{ background: "var(--tbm-cream)" }}>
                <div className="tbm-wrap" style={{ paddingTop: 48, paddingBottom: 72 }}>
                    <p className="tbm-tt-empty" style={{ borderTop: 0, paddingTop: 0 }}>
                        We could not load the session list just now. You can still book a private
                        or duet session on our Momence page.
                    </p>
                    <a
                        className="tbm-btn"
                        href={MOMENCE_APPOINTMENTS_URL}
                        target="_blank"
                        rel="noopener noreferrer"
                        style={{
                            marginTop: 20,
                            background: "var(--tbm-ink)",
                            color: "var(--tbm-cream)",
                        }}
                    >
                        Book a session
                    </a>
                </div>
            </div>
        );
    }

    const allByRequest = services.every((service) => service.byRequest);

    return (
        <div style={{ background: "var(--tbm-cream)" }}>
            <div className="tbm-wrap" style={{ paddingTop: 48, paddingBottom: 72 }}>
                <h2 className="tbm-tt-dayhead" style={{ marginTop: 0 }}>
                    Private and duet sessions
                </h2>

                {allByRequest ? (
                    <p
                        style={{
                            margin: "12px 0 0",
                            maxWidth: "62ch",
                            fontSize: 16,
                            lineHeight: 1.6,
                            color: "var(--tbm-text-muted)",
                        }}
                    >
                        {BY_REQUEST_NOTE}
                    </p>
                ) : null}

                <ul className="tbm-tt-list" style={{ marginTop: 20 }}>
                    {services.map((service) => (
                        <li className="tbm-tt-row" key={service.id}>
                            {/* ---- how long ---- */}
                            <div className="tbm-tt-time">
                                <span
                                    className="tbm-lbl"
                                    style={{
                                        color: "var(--tbm-text-subtle)",
                                        letterSpacing: "0.08em",
                                    }}
                                >
                                    {service.duration}
                                </span>
                                {service.capacity ? (
                                    <span style={{ fontSize: 14, color: "var(--tbm-text-muted)" }}>
                                        {service.capacity}
                                    </span>
                                ) : null}
                            </div>

                            {/* ---- what it is ---- */}
                            <div className="tbm-tt-what">
                                <div className="tbm-tt-whattext">
                                    <h3
                                        style={{
                                            margin: 0,
                                            fontSize: "clamp(19px, 1.6vw, 22px)",
                                            fontWeight: 400,
                                            lineHeight: 1.25,
                                            color: "var(--tbm-ink)",
                                        }}
                                    >
                                        {service.name}
                                    </h3>
                                    {/* Short enough to read at a glance, so it is
                                        open rather than behind a toggle the way a
                                        class description is. */}
                                    {service.description ? (
                                        <p
                                            style={{
                                                margin: "6px 0 0",
                                                maxWidth: "58ch",
                                                fontSize: 15,
                                                lineHeight: 1.5,
                                                color: "var(--tbm-text-muted)",
                                            }}
                                        >
                                            {service.description}
                                        </p>
                                    ) : null}
                                </div>
                            </div>

                            {/* ---- what it costs ---- */}
                            <div className="tbm-tt-meta">
                                {service.byRequest && !allByRequest ? (
                                    <span
                                        className="tbm-lbl"
                                        style={{ color: "var(--tbm-text-subtle)" }}
                                    >
                                        By request
                                    </span>
                                ) : null}
                                <span style={{ fontSize: 16, color: "var(--tbm-text-body)" }}>
                                    {priceLabel(service)}
                                </span>
                            </div>

                            {/* ---- over to Momence ---- */}
                            <div className="tbm-tt-cta">
                                <a
                                    className="tbm-btn"
                                    href={service.href}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    style={{
                                        width: "100%",
                                        background: "var(--tbm-ink)",
                                        color: "var(--tbm-cream)",
                                    }}
                                >
                                    {service.byRequest ? "Request" : "Book"}
                                    <span className="tbm-sr-only">
                                        {` ${service.name}, opens in a new tab`}
                                    </span>
                                </a>
                            </div>
                        </li>
                    ))}
                </ul>
            </div>
        </div>
    );
}
