"use client";

/* ************************************************************
                        NOTES
   The section list the three legal editors share.

   A legal page is a run of sections, each with a heading, the
   anchor old links point at, an optional label for the jump list
   and the copy itself. Sections can be added, reordered and
   removed, so a new clause is a panel edit rather than a code
   change.
************************************************************ */

import {
    AddItemButton,
    FieldGroup,
    RichTextInput,
    TextAreaInput,
    TextInput,
} from "@/components/admin/_shared/form-primitives";
import ListControls, {
    moveItem,
    removeAt,
    replaceAt,
} from "@/components/admin/_shared/ListControls";
import type { LegalSection } from "@/config/legal";

/** "Direct Debit" → "direct-debit", for a brand new section. */
function slugify(heading: string): string {
    return heading
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-+|-+$/g, "")
        .slice(0, 60);
}

export default function LegalSectionsInput({
    sections,
    onChange,
    urlPath,
}: {
    sections: LegalSection[];
    onChange: (next: LegalSection[]) => void;
    /** e.g. "/terms-policies", shown when explaining the anchors. */
    urlPath: string;
}) {
    const patch = (index: number, change: Partial<LegalSection>) =>
        onChange(replaceAt(sections, index, change));

    return (
        <FieldGroup
            title="Sections"
            description={`Each section becomes a heading and a block of copy, in this order. ${sections.length} on the page.`}
            toolbar={
                <AddItemButton
                    onClick={() =>
                        onChange([
                            ...sections,
                            {
                                id: "",
                                navLabel: "",
                                heading: "",
                                lede: "",
                                body: "",
                            },
                        ])
                    }
                >
                    Add section
                </AddItemButton>
            }
        >
            {sections.map((section, index) => (
                <div
                    key={index}
                    className="rounded-lg border border-[rgba(18,23,23,0.10)] bg-[#fafbf7] p-4 space-y-3"
                >
                    <div className="flex items-center justify-between gap-2">
                        <span className="text-[10px] font-semibold uppercase tracking-wider text-brand-black/45">
                            {section.heading.trim()
                                ? `${index + 1}. ${section.heading}`
                                : `Section ${index + 1}`}
                        </span>
                        <ListControls
                            index={index}
                            length={sections.length}
                            onMove={(delta) =>
                                onChange(moveItem(sections, index, delta))
                            }
                            onRemove={() => onChange(removeAt(sections, index))}
                        />
                    </div>

                    <TextInput
                        label="Heading"
                        value={section.heading}
                        onChange={(heading) =>
                            patch(index, {
                                heading,
                                // A section that has never had an anchor gets
                                // one from its heading. An existing anchor is
                                // left alone, because links point at it.
                                id: section.id || slugify(heading),
                            })
                        }
                        hint="Leave blank for a block of copy with no heading"
                    />

                    <div className="grid gap-3 sm:grid-cols-2">
                        <TextInput
                            label="Jump list label"
                            value={section.navLabel}
                            onChange={(navLabel) => patch(index, { navLabel })}
                            placeholder="DIRECT DEBIT"
                            hint="Blank keeps it out of the list"
                        />
                        <TextInput
                            label="Link anchor"
                            value={section.id}
                            onChange={(id) => patch(index, { id })}
                            placeholder="direct-debit"
                            hint="Changing this breaks old links"
                        />
                    </div>
                    <p className="-mt-1 text-[11px] leading-relaxed text-brand-black/45">
                        The anchor is the end of the web address that jumps
                        straight to this section, as in{" "}
                        <code className="rounded bg-brand-black/[0.06] px-1">
                            {urlPath}#{section.id || "section"}
                        </code>
                        . Links from emails and the old site point at these, so
                        it is worth leaving them as they are.
                    </p>

                    <TextAreaInput
                        label="Emphasised line"
                        value={section.lede}
                        onChange={(lede) => patch(index, { lede })}
                        rows={2}
                        hint="Optional, sits above the copy"
                    />

                    <RichTextInput
                        label="Copy"
                        value={section.body}
                        onChange={(body) => patch(index, { body })}
                        rows={16}
                        hint={`${section.body.trim() ? section.body.trim().split(/\s+/).length : 0} words`}
                    />
                </div>
            ))}
        </FieldGroup>
    );
}
