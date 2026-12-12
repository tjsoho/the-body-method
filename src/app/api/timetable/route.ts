/* ************************************************************
                        NOTES
   The timetable the browser talks to.

   A thin pass-through to src/lib/momence.ts so the page can
   change day or filter without a reload. It exists so the
   browser never has to know Momence's address, and so the
   shape the UI depends on is ours rather than theirs.

   Reads only. There is nothing to write here: booking happens
   on Momence's own checkout page.
************************************************************ */

import { NextResponse } from "next/server";
import { MOMENCE_SCHEDULE_TTL_SECONDS } from "@/config/momence";
import { getTimetable } from "@/lib/momence";

/** Guards against a nonsense day key reaching the date maths. */
const DAY_PATTERN = /^\d{4}-\d{2}-\d{2}$/;

function positiveInt(value: string | null): number | null {
    if (!value) return null;
    const n = Number(value);
    return Number.isInteger(n) && n > 0 ? n : null;
}

export async function GET(request: Request) {
    const params = new URL(request.url).searchParams;

    const day = params.get("day") ?? "";
    if (!DAY_PATTERN.test(day)) {
        return NextResponse.json({ error: "A day in the form 2026-12-13 is required." }, { status: 400 });
    }

    const pageParam = Number(params.get("page") ?? "0");
    const page = Number.isInteger(pageParam) && pageParam >= 0 ? pageParam : 0;

    const result = await getTimetable({
        day,
        studioId: positiveInt(params.get("studioId")),
        teacherId: positiveInt(params.get("teacherId")),
        // An id we do not know simply means no filter, so there is
        // nothing to validate here beyond passing it along.
        classType: params.get("class"),
        page,
    });

    if (!result) {
        // Momence is down or changed shape. Say so plainly: the page
        // turns this into "book on Momence" rather than an empty day.
        return NextResponse.json({ error: "The timetable is unavailable." }, { status: 502 });
    }

    return NextResponse.json(result, {
        headers: {
            "Cache-Control": `public, s-maxage=${MOMENCE_SCHEDULE_TTL_SECONDS}, stale-while-revalidate=60`,
        },
    });
}
