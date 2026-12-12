/* ************************************************************
   The seven kinds of class, in the studio's own words.

   WHY THIS IS A MAPPING AND NOT A FIELD
   Momence has no category on a session. It has a name, and the
   studio names its classes for the people who already come:
   "Studio Pilates", "Power Pilates", "Yin, Roll, + Release".
   The classes page groups the same classes the way a stranger
   would look for them: Reformer, Mat, Yoga, Barre, Yin,
   Restorative, Meditation.
   So something has to join the two, and this is it.

   The ids match the card ids on /classes, which is what makes
   "View times" on a card able to open the timetable already
   filtered to that kind.

   WHEN A NEW CLASS APPEARS
   A class whose name matches nothing here still shows on the
   timetable; it is simply not reachable through a category
   filter until a pattern covers it. That is the right way round:
   a class the studio can sell never disappears because this file
   went out of date.

   Checked against every class Momence had scheduled over four
   weeks in December 2026: nineteen distinct names, all matched.
   Two were not obvious and were settled by reading the studio's
   own description rather than guessing from the name.
   "Strength + Stretch" says it uses the reformer. "Power
   Pilates" is mat work at Cornerstone.
************************************************************ */

export type ClassType = {
    /** Matches the card id on /classes. */
    id: string;
    /** What the timetable's filter calls it. */
    label: string;
    /** Tested against Momence's session name. */
    pattern: RegExp;
};

export const CLASS_TYPES: ClassType[] = [
    {
        id: "reformer",
        label: "Reformer Pilates",
        pattern: /studio pilates|semi[\s-]*private|strength \+ stretch/i,
    },
    {
        id: "mat-pilates",
        label: "Mat Pilates",
        pattern: /pilates mat|power pilates/i,
    },
    {
        id: "yoga",
        label: "Yoga",
        pattern: /vinyasa|slow flow/i,
    },
    {
        id: "barre",
        label: "Barre Pilates",
        pattern: /barre/i,
    },
    {
        // A class can sit in more than one of these. "Yin +
        // Meditation" belongs under both yin and meditation, and
        // someone looking for either should find it.
        id: "yin",
        label: "Yin Yoga",
        pattern: /yin/i,
    },
    {
        id: "restorative",
        label: "Restorative Yoga",
        pattern: /restorative/i,
    },
    {
        id: "meditation",
        label: "Meditation and release",
        pattern: /meditation|roll|release|function & fascia/i,
    },
];

/** Null for anything we do not recognise, which means no filter. */
export function findClassType(id: string | null | undefined): ClassType | null {
    if (!id) return null;
    return CLASS_TYPES.find((t) => t.id === id) ?? null;
}

/** Where a card on /classes sends someone who wants the times. */
export function classTimesHref(id: string): string {
    return `/timetable?class=${encodeURIComponent(id)}`;
}
