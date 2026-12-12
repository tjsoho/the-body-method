/* ************************************************************
   /admin/disclaimer : the Disclaimer editor.
************************************************************ */

import LegalInputs from "@/components/admin/legal/LegalInputs";
import { loadEditorData } from "@/utils/admin-page";
import type { LegalContent } from "@/config/legal";
import { DISCLAIMER_SLUG, disclaimerFallbackData } from "@/app/disclaimer/_config";

export const dynamic = "force-dynamic";
export const revalidate = 0;

export default async function Page() {
    const data = await loadEditorData<LegalContent>(
        DISCLAIMER_SLUG,
        disclaimerFallbackData,
    );

    return (
        <LegalInputs
            slug={DISCLAIMER_SLUG}
            pageTitle="Disclaimer"
            urlPath="/disclaimer"
            initialContent={data.content}
            initialTitle={data.title}
            initialDescription={data.description}
            initialMetaTitle={data.metaTitle}
            initialMetaDescription={data.metaDescription}
        />
    );
}
