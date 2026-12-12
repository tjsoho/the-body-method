"use client";

/* ************************************************************
   TBM footer.

   Mirrors the approved V3: forest background, wordmark top-left,
   two nav columns (approved footer link set + secondary links). The
   "Careers / Teach With Us" link opens the careers popup — stub for
   now, built in a follow-up turn.

   Content is static here because Sarah signed off the exact link labels
   and destinations. Any change should go through her, not an untracked
   admin edit, so this stays source-controlled rather than CMS.

   The legal links used to point out to the old Squarespace site, which
   would have broken the day the domain moved across. They point at our
   own pages now, which carry the same copy word for word.
************************************************************ */

import Link from "next/link";
import { usePathname } from "next/navigation";
import CareersPopup from "./CareersPopup";
import { BOOKING_URL } from "@/config/booking";

export default function Footer() {
    const pathname = usePathname();
    if (pathname?.startsWith("/admin")) return null;

    return (
        <footer
            style={{
                background: "#1b2518",
                color: "#dfdede",
                paddingTop: 75,
                paddingBottom: 75,
                fontFamily: "var(--font-lora)",
            }}
        >
            <div
                className="tbm-wrap tbm-g12"
                style={{ rowGap: 48, alignItems: "start" }}
            >
                <div className="tbm-c-l5">
                    <Link
                        href="/"
                        aria-label="The Body Method home"
                        style={{
                            display: "inline-block",
                            color: "#f4f2ed",
                            textDecoration: "none",
                            border: "1px solid rgba(244,242,237,.7)",
                            padding: "8px 14px 10px",
                            fontSize: 17,
                            letterSpacing: ".3em",
                            whiteSpace: "nowrap",
                        }}
                    >
                        <em>the</em>.body.method
                    </Link>
                </div>

                <nav
                    className="tbm-c-f3"
                    aria-label="Footer"
                    style={{
                        display: "flex",
                        flexDirection: "column",
                        gap: 16,
                        fontSize: 15,
                        lineHeight: 1.4,
                    }}
                >
                    <span style={{ color: "#dfdede" }}>Gift cards: TBC with Momence</span>
                    <Link href="/terms-policies" style={{ color: "#dfdede" }}>
                        Membership Terms
                    </Link>
                    <Link
                        href="/terms-policies#attendance-cancellations"
                        style={{ color: "#dfdede" }}
                    >
                        Cancellation Policy
                    </Link>
                    <Link href="/privacy-copyright" style={{ color: "#dfdede" }}>
                        Privacy Policy
                    </Link>
                </nav>

                <nav
                    className="tbm-c-f4"
                    aria-label="Secondary"
                    style={{
                        display: "flex",
                        flexDirection: "column",
                        gap: 16,
                        fontSize: 15,
                        lineHeight: 1.4,
                    }}
                >
                    <Link href="/about" style={{ color: "#dfdede" }}>Our Story</Link>
                    <Link href="/faq" style={{ color: "#dfdede" }}>FAQ</Link>
                    <Link href="/contact" style={{ color: "#dfdede" }}>Contact + Locations</Link>
                    {/* Members sign in through Momence; there is no
                        member area on this site. */}
                    <a
                        href={BOOKING_URL}
                        target="_blank"
                        rel="noopener noreferrer"
                        style={{ color: "#dfdede" }}
                    >
                        Member Login
                    </a>
                    <Link href="/disclaimer" style={{ color: "#dfdede" }}>Disclaimer</Link>
                    {/* Accessibility sat here pointing at /accessibility, which
                        has never existed and returned a 404 on every page of
                        the site. Nobody has written an accessibility statement
                        yet, so the link is out until there is one to point at. */}
                    <CareersPopup>Careers / Teach With Us</CareersPopup>
                </nav>
            </div>
        </footer>
    );
}
