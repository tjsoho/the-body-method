"use client";

/* ************************************************************
                        NOTES
   The editor the three legal pages share.

   Terms + Policies, Privacy + Copyright and the Disclaimer are
   the same shape, so they get the same four-part form: the
   forest band at the top, the intro and its jump list, the
   sections themselves, and a closing note.

   Everything the page renders is here, including the anchors old
   links point at and the page's own search metadata.
************************************************************ */

import { useState } from "react";
import {
    FieldGroup,
    RichTextInput,
    TextInput,
} from "@/components/admin/_shared/form-primitives";
import { EditorShell } from "@/components/admin/_shared/EditorShell";
import { BandHeroFields } from "@/components/admin/_shared/HeroFields";
import { usePageEditor } from "@/components/admin/_shared/usePageEditor";
import LegalSectionsInput from "@/components/admin/legal/LegalSectionsInput";
import type { LegalContent } from "@/config/legal";

type SectionKey = "hero" | "intro" | "sections" | "footnote";

const SECTIONS: { value: SectionKey; label: string }[] = [
    { value: "hero", label: "1. Hero" },
    { value: "intro", label: "2. Intro + jump list" },
    { value: "sections", label: "3. Sections" },
    { value: "footnote", label: "4. Closing note" },
];

export default function LegalInputs({
    slug,
    pageTitle,
    urlPath,
    initialContent,
    initialTitle,
    initialDescription,
    initialMetaTitle,
    initialMetaDescription,
}: {
    slug: string;
    pageTitle: string;
    urlPath: string;
    initialContent: LegalContent;
    initialTitle: string;
    initialDescription: string;
    initialMetaTitle: string;
    initialMetaDescription: string;
}) {
    const [section, setSection] = useState<SectionKey>("hero");
    const editor = usePageEditor<LegalContent>({
        slug,
        pageTitle,
        initialContent,
        initialTitle,
        initialDescription,
        initialMetaTitle,
        initialMetaDescription,
    });

    const { content, patch, setField } = editor;

    const wordCount = content.sections.reduce(
        (sum, item) =>
            sum + (item.body.trim() ? item.body.trim().split(/\s+/).length : 0),
        0,
    );

    return (
        <EditorShell
            pageTitle={pageTitle}
            urlPath={urlPath}
            sections={SECTIONS}
            active={section}
            onSectionChange={setSection}
            metaTitle={editor.metaTitle}
            onMetaTitleChange={editor.setMetaTitle}
            metaDescription={editor.metaDescription}
            onMetaDescriptionChange={editor.setMetaDescription}
            onSave={editor.save}
            isSaving={editor.isSaving}
            saveStatus={editor.saveStatus}
        >
            {section === "hero" && (
                <BandHeroFields value={content.hero} onChange={patch("hero")} />
            )}

            {section === "intro" && (
                <FieldGroup
                    title="Intro and jump list"
                    description="The copy above the sections, and the list of links that jumps down to them."
                >
                    <RichTextInput
                        label="Intro copy"
                        value={content.intro}
                        onChange={(intro) => setField("intro", intro)}
                        rows={6}
                        hint="Optional"
                    />
                    <TextInput
                        label="Jump list heading"
                        value={content.jumpToLabel}
                        onChange={(jumpToLabel) =>
                            setField("jumpToLabel", jumpToLabel)
                        }
                        placeholder="JUMP TO:"
                        size="md"
                        hint="Leave blank to hide the list"
                    />
                    <p className="text-[11px] leading-relaxed text-brand-black/45">
                        The list itself is built from the sections. A section
                        appears in it once it has a jump list label, which you
                        set under Sections.
                    </p>
                </FieldGroup>
            )}

            {section === "sections" && (
                <LegalSectionsInput
                    sections={content.sections}
                    onChange={(sections) => setField("sections", sections)}
                    urlPath={urlPath}
                />
            )}

            {section === "footnote" && (
                <FieldGroup
                    title="Closing note"
                    description="A sand band at the foot of the page. Left blank, nothing shows."
                >
                    <RichTextInput
                        label="Copy"
                        value={content.footnote}
                        onChange={(footnote) => setField("footnote", footnote)}
                        rows={4}
                        hint={`${wordCount} words on the page above`}
                    />
                </FieldGroup>
            )}
        </EditorShell>
    );
}
