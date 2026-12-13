"use client";

/* ************************************************************
                        NOTES
   Classes or appointments.

   Two things people book and they work nothing alike, so they
   get a tab each rather than one list pretending to hold both.
   Classes is first because it is what almost everyone wants.

   The appointments frame is only mounted once its tab is
   opened. It is a whole Momence page, and loading it behind
   the timetable would cost every visitor a page they never
   asked for.

   The chosen tab is kept in the address as ?book=appointments,
   so "book a private" can be linked to from anywhere on the
   site and lands on the right panel.
************************************************************ */

import { useEffect, useState } from "react";
import type { TimetableFilters, TimetablePage } from "@/lib/momence";
import AppointmentsEmbed from "./AppointmentsEmbed";
import Timetable from "./Timetable";

type Panel = "classes" | "appointments";

type Props = {
    days: string[];
    filters: TimetableFilters;
    initial: TimetablePage | null;
    /** Which tab to open on, read from the URL on the server. */
    openOn: Panel;
    /** Passed straight through to the timetable. Both come from ?class=. */
    initialClassType?: string | null;
    initialDay?: string;
};

const TABS: { id: Panel; label: string }[] = [
    { id: "classes", label: "Classes" },
    { id: "appointments", label: "Private & duet" },
];

export default function BookingPanels({
    days,
    filters,
    initial,
    openOn,
    initialClassType = null,
    initialDay,
}: Props) {
    const [panel, setPanel] = useState<Panel>(openOn);
    /** Once opened, the frame stays mounted so going back is instant. */
    const [appointmentsSeen, setAppointmentsSeen] = useState(openOn === "appointments");

    useEffect(() => {
        if (panel === "appointments") setAppointmentsSeen(true);
    }, [panel]);

    function choose(next: Panel) {
        setPanel(next);
        const url = new URL(window.location.href);
        if (next === "classes") url.searchParams.delete("book");
        else url.searchParams.set("book", next);
        window.history.replaceState(null, "", url.toString());
    }

    return (
        <>
            <div className="tbm-tt-tabsbar">
                <div className="tbm-wrap">
                    <div role="tablist" aria-label="What would you like to book?" className="tbm-tt-tabs">
                        {TABS.map((tab) => (
                            <button
                                key={tab.id}
                                type="button"
                                role="tab"
                                id={`tbm-tab-${tab.id}`}
                                aria-selected={panel === tab.id}
                                aria-controls={`tbm-panel-${tab.id}`}
                                className="tbm-tt-tab"
                                data-selected={panel === tab.id ? "true" : "false"}
                                onClick={() => choose(tab.id)}
                            >
                                {tab.label}
                            </button>
                        ))}
                    </div>
                </div>
            </div>

            <div
                role="tabpanel"
                id="tbm-panel-classes"
                aria-labelledby="tbm-tab-classes"
                hidden={panel !== "classes"}
            >
                <Timetable
                        days={days}
                        filters={filters}
                        initial={initial}
                        initialClassType={initialClassType}
                        initialDay={initialDay}
                    />
            </div>

            <div
                role="tabpanel"
                id="tbm-panel-appointments"
                aria-labelledby="tbm-tab-appointments"
                hidden={panel !== "appointments"}
            >
                {appointmentsSeen ? <AppointmentsEmbed /> : null}
            </div>
        </>
    );
}
