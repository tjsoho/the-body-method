/* ************************************************************
   /timetable — the live class timetable and appointment booker.

   The first day is fetched here rather than in the browser, so
   the page arrives with real classes in it. Everything after
   that first paint goes through /api/timetable.

   Nothing on this page takes a payment. Booking finishes on
   Momence's own checkout page for the chosen class, which is
   where the account, the pass and the card already live. See
   src/lib/momence.ts for the reasoning.

   Editable copy at ./_config; the classes themselves come from
   Momence and are managed in the Momence dashboard.
************************************************************ */

import type { Metadata } from "next";
import { BandHero } from "@/components/core/PageHero";
import BookingPanels from "@/components/booking/BookingPanels";
import PassGrid from "@/components/booking/PassGrid";
import { getTimetable, getTimetableFilters, studioDayKeys } from "@/lib/momence";
import { getPasses } from "@/lib/momence-passes";
import { getAppointmentServices } from "@/lib/momence-appointments";
import { findClassType } from "@/config/class-types";
import getPage from "@/server-actions/page";
import { externalLinkProps } from "@/utils/links";
import { buildPageMetadata } from "@/utils/seo";
import {
    TIMETABLE_DAYS,
    TIMETABLE_SLUG,
    timetableFallbackData,
    type TimetablePageProps,
} from "./_config";

/* Spots remaining goes stale in minutes, so this page is never
   pre-rendered at build time. The Momence calls inside it carry
   their own short cache, which is what actually spares Momence
   the traffic. */
export const dynamic = "force-dynamic";
export const revalidate = 0;

export async function generateMetadata(): Promise<Metadata> {
    return buildPageMetadata(TIMETABLE_SLUG);
}

type Search = { book?: string; class?: string };

export default async function TimetablePage({
    searchParams,
}: {
    searchParams: Promise<Search>;
}) {
    const [page, filters, passGroups, appointments, { book, class: classParam }] =
        await Promise.all([
            getPage<TimetablePageProps>(TIMETABLE_SLUG, timetableFallbackData),
            getTimetableFilters(),
            getPasses(),
            getAppointmentServices(),
            searchParams,
        ]);

    const days = studioDayKeys(TIMETABLE_DAYS);
    const classType = findClassType(classParam)?.id ?? null;

    /* Opening day.

       Without a class filter it is today, and one fetch does it.

       With one, today is very often the wrong answer: Restorative
       Yoga runs three times a month, so "View times" on the classes
       page would land on an empty list and read as if the studio had
       stopped running it. So the first week is checked at once and
       the page opens on the first day that actually has it. A week
       is the cap on purpose: past that the honest answer is an empty
       day with the filter visible, not a jump a fortnight ahead. */
    const lookahead = classType ? Math.min(7, days.length) : 1;
    const firstWeek = await Promise.all(
        days
            .slice(0, lookahead)
            .map((day) => getTimetable({ day, classType }).then((r) => ({ day, r }))),
    );
    const firstWithClasses = firstWeek.find((d) => (d.r?.sessions.length ?? 0) > 0);
    const opening = firstWithClasses ?? firstWeek[0];

    const initialDay = opening.day;
    const initial = opening.r;

    const { hero, intro, passes } = page.content;

    return (
        <>
            <BandHero content={hero} />

            {intro ? (
                <section style={{ background: "var(--tbm-cream)", color: "var(--tbm-ink)" }}>
                    <div className="tbm-wrap" style={{ paddingTop: 56, paddingBottom: 8 }}>
                        <p
                            style={{
                                margin: 0,
                                maxWidth: "60ch",
                                fontSize: 18,
                                lineHeight: 1.6,
                                color: "var(--tbm-text-body)",
                            }}
                        >
                            {intro}
                        </p>
                    </div>
                </section>
            ) : null}

            <PassGrid groups={passGroups} />

            <BookingPanels
                days={days}
                filters={filters}
                initial={initial}
                initialClassType={classType}
                initialDay={initialDay}
                appointments={appointments}
                openOn={book === "appointments" ? "appointments" : "classes"}
            />

            {/* ============ CLOSING PROMPT ============ */}
            {/* The passes are already on this page, so this band does
                not sell them again. It catches the person who got to
                the bottom without deciding anything. */}
            <section
                style={{
                    background: "var(--tbm-forest)",
                    color: "var(--tbm-on-dark-strong)",
                }}
            >
                <div className="tbm-wrap" style={{ paddingTop: 72, paddingBottom: 72 }}>
                    <h2
                        style={{
                            margin: 0,
                            fontWeight: 400,
                            fontSize: "clamp(28px, 3vw, 40px)",
                            lineHeight: 1.2,
                        }}
                    >
                        {passes.heading}
                    </h2>
                    <p
                        style={{
                            margin: "16px 0 32px",
                            maxWidth: "58ch",
                            fontSize: 18,
                            lineHeight: 1.6,
                            color: "var(--tbm-on-dark-body)",
                        }}
                    >
                        {passes.body}
                    </p>
                    <div style={{ display: "flex", flexWrap: "wrap", gap: 16 }}>
                        <a
                            className="tbm-btn"
                            href={passes.primaryHref}
                            {...externalLinkProps(passes.primaryHref)}
                            style={{ background: "var(--tbm-cream)", color: "var(--tbm-ink)" }}
                        >
                            {passes.primaryLabel}
                        </a>
                        <a
                            className="tbm-btn"
                            href={passes.secondaryHref}
                            {...externalLinkProps(passes.secondaryHref)}
                            style={{
                                border: "1px solid var(--tbm-on-dark-strong)",
                                color: "var(--tbm-on-dark-strong)",
                            }}
                        >
                            {passes.secondaryLabel}
                        </a>
                    </div>
                </div>
            </section>
        </>
    );
}
