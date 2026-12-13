"use client";

/* ************************************************************
                        NOTES
   The class timetable.

   Pick a day, narrow it down, book. Everything a visitor used
   to do on Momence's page, on ours, in our type, at our speed.

   The first day is rendered on the server so the page is
   useful before any JavaScript runs and so search engines see
   real classes. After that the day strip and the filters fetch
   from /api/timetable, which is our own cached route rather
   than Momence directly.

   The one state worth being careful about is a failure. If the
   timetable cannot load we do not show an empty day, which
   reads as "no classes on". We say it is unavailable and send
   people to the Momence page, which is where they were going
   before this existed.
************************************************************ */

import { useCallback, useEffect, useRef, useState } from "react";
import { CLASS_TYPES } from "@/config/class-types";
import { MOMENCE_SITE, MOMENCE_HOST_SLUG } from "@/config/momence";
import type { TimetableFilters, TimetablePage, TimetableSession } from "@/lib/momence";
import SessionRow from "./SessionRow";
import { formatDayNumber, formatLongDay, formatMonth, formatWeekday } from "./format";

const MOMENCE_PAGE = `${MOMENCE_SITE}/u/${MOMENCE_HOST_SLUG}`;

type Props = {
    /** Brisbane day keys, today first. */
    days: string[];
    filters: TimetableFilters;
    /** The first day, already fetched on the server. Null if that failed. */
    initial: TimetablePage | null;
    /**
     * A CLASS_TYPES id the page arrived with, from a "View times"
     * link on /classes. The server has already applied it, so this
     * only has to agree with what is on screen.
     */
    initialClassType?: string | null;
    /**
     * Which day to open on. Normally today, but arriving with a
     * class filter opens on the next day that actually has that
     * class, so nobody lands on an empty list.
     */
    initialDay?: string;
};

type Status = "ready" | "loading" | "failed";

export default function Timetable({
    days,
    filters,
    initial,
    initialClassType = null,
    initialDay,
}: Props) {
    const [day, setDay] = useState(initialDay ?? days[0]);
    const [classType, setClassType] = useState<string | null>(initialClassType);
    const [studioId, setStudioId] = useState<number | null>(null);
    const [teacherId, setTeacherId] = useState<number | null>(null);
    const [openOnly, setOpenOnly] = useState(false);

    const [sessions, setSessions] = useState<TimetableSession[]>(initial?.sessions ?? []);
    const [status, setStatus] = useState<Status>(initial ? "ready" : "failed");

    /** Only the newest request may write to state. */
    const requestRef = useRef(0);
    /** The server already fetched the opening view, so skip that fetch once. */
    const primed = useRef(initial !== null);

    const load = useCallback(async () => {
        const ticket = requestRef.current + 1;
        requestRef.current = ticket;
        setStatus("loading");

        const params = new URLSearchParams({ day });
        if (classType) params.set("class", classType);
        if (studioId) params.set("studioId", String(studioId));
        if (teacherId) params.set("teacherId", String(teacherId));

        try {
            const res = await fetch(`/api/timetable?${params.toString()}`);
            if (!res.ok) throw new Error(String(res.status));
            const page = (await res.json()) as TimetablePage;
            if (requestRef.current !== ticket) return;
            setSessions(page.sessions);
            setStatus("ready");
        } catch {
            if (requestRef.current !== ticket) return;
            setSessions([]);
            setStatus("failed");
        }
    }, [day, classType, studioId, teacherId]);

    useEffect(() => {
        if (primed.current) {
            primed.current = false;
            return;
        }
        void load();
    }, [load]);

    const shown = openOnly
        ? sessions.filter((s) => !s.isCancelled && (!s.isFull || s.waitlistOpen))
        : sessions;

    const clearable =
        classType !== null || studioId !== null || teacherId !== null || openOnly;

    return (
        <section
            aria-labelledby="tbm-timetable-heading"
            style={{ background: "var(--tbm-cream)", color: "var(--tbm-ink)" }}
        >
            <div className="tbm-wrap" style={{ paddingTop: 48, paddingBottom: 72 }}>
                <h2 id="tbm-timetable-heading" className="tbm-sr-only">
                    Class timetable
                </h2>

                {/* ============ DAYS ============ */}
                {/* A group of toggles rather than a tablist: the days do not
                    each own a panel, they change what one list shows. */}
                <div className="tbm-tt-days" role="group" aria-label="Choose a day">
                    {days.map((key) => {
                        const selected = key === day;
                        return (
                            <button
                                key={key}
                                type="button"
                                aria-pressed={selected}
                                className="tbm-tt-day"
                                data-selected={selected ? "true" : "false"}
                                onClick={() => setDay(key)}
                            >
                                <span className="tbm-lbl" style={{ letterSpacing: "0.12em" }}>
                                    {formatWeekday(key)}
                                </span>
                                <span style={{ fontSize: 20, lineHeight: 1.1 }}>
                                    {formatDayNumber(key)}
                                </span>
                                <span
                                    className="tbm-lbl"
                                    style={{ letterSpacing: "0.12em", opacity: 0.7 }}
                                >
                                    {formatMonth(key)}
                                </span>
                            </button>
                        );
                    })}
                </div>

                {/* ============ FILTERS ============ */}
                <div className="tbm-tt-filters">
                    <label className="tbm-tt-field">
                        <span className="tbm-lbl" style={{ color: "var(--tbm-text-subtle)" }}>
                            Class
                        </span>
                        <select
                            value={classType ?? ""}
                            onChange={(e) => setClassType(e.target.value || null)}
                        >
                            <option value="">All classes</option>
                            {CLASS_TYPES.map((t) => (
                                <option key={t.id} value={t.id}>
                                    {t.label}
                                </option>
                            ))}
                        </select>
                    </label>

                    <label className="tbm-tt-field">
                        <span className="tbm-lbl" style={{ color: "var(--tbm-text-subtle)" }}>
                            Studio
                        </span>
                        <select
                            value={studioId ?? ""}
                            onChange={(e) => setStudioId(e.target.value ? Number(e.target.value) : null)}
                        >
                            <option value="">Both studios</option>
                            {filters.studios.map((s) => (
                                <option key={s.id} value={s.id}>
                                    {s.name}
                                </option>
                            ))}
                        </select>
                    </label>

                    <label className="tbm-tt-field">
                        <span className="tbm-lbl" style={{ color: "var(--tbm-text-subtle)" }}>
                            Teacher
                        </span>
                        <select
                            value={teacherId ?? ""}
                            onChange={(e) => setTeacherId(e.target.value ? Number(e.target.value) : null)}
                        >
                            <option value="">Anyone</option>
                            {filters.teachers.map((t) => (
                                <option key={t.id} value={t.id}>
                                    {t.name}
                                </option>
                            ))}
                        </select>
                    </label>

                    <label className="tbm-tt-check">
                        <input
                            type="checkbox"
                            checked={openOnly}
                            onChange={(e) => setOpenOnly(e.target.checked)}
                        />
                        <span>Only classes I can book</span>
                    </label>

                    {clearable ? (
                        <button
                            type="button"
                            className="tbm-tt-clear"
                            onClick={() => {
                                setClassType(null);
                                setStudioId(null);
                                setTeacherId(null);
                                setOpenOnly(false);
                            }}
                        >
                            Clear
                        </button>
                    ) : null}
                </div>

                {/* ============ RESULTS ============ */}
                <h3 className="tbm-tt-dayhead">{formatLongDay(day)}</h3>

                <div aria-live="polite" aria-busy={status === "loading"}>
                    {status === "failed" ? (
                        <p className="tbm-tt-empty">
                            The timetable is not loading right now. You can still see every class and
                            book on{" "}
                            <a
                                href={MOMENCE_PAGE}
                                target="_blank"
                                rel="noopener noreferrer"
                                style={{ color: "var(--tbm-forest)" }}
                            >
                                our Momence page
                            </a>
                            .
                        </p>
                    ) : status === "loading" && shown.length === 0 ? (
                        <ul className="tbm-tt-list" aria-hidden="true">
                            {[0, 1, 2, 3].map((n) => (
                                <li key={n} className="tbm-tt-skeleton" />
                            ))}
                        </ul>
                    ) : shown.length === 0 ? (
                        <p className="tbm-tt-empty">
                            {clearable
                                ? "Nothing matches that on this day. Try clearing a filter or picking another day."
                                : day === days[0]
                                  ? "That is today done. Pick tomorrow to see what is on next."
                                  : "No classes on this day."}
                        </p>
                    ) : (
                        <ul
                            className="tbm-tt-list"
                            style={{ opacity: status === "loading" ? 0.45 : 1 }}
                        >
                            {shown.map((session) => (
                                <SessionRow key={session.id} session={session} />
                            ))}
                        </ul>
                    )}
                </div>
            </div>
        </section>
    );
}
