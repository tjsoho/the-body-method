/* ************************************************************
   /admin/privacy-copyright : the Privacy + Copyright editor.
************************************************************ */

import LegalInputs from "@/components/admin/legal/LegalInputs";
import { loadEditorData } from "@/utils/admin-page";
import type { LegalContent } from "@/config/legal";
import { PRIVACY_COPYRIGHT_SLUG, privacyCopyrightFallbackData } from "@/app/privacy-copyright/_config";

export const dynamic = "force-dynamic";
export const revalidate = 0;

export default async function Page() {
    const data = await loadEditorData<LegalContent>(
        PRIVACY_COPYRIGHT_SLUG,
        privacyCopyrightFallbackData,
    );

    return (
        <LegalInputs
            slug={PRIVACY_COPYRIGHT_SLUG}
            pageTitle="Privacy + Copyright"
            urlPath="/privacy-copyright"
            initialContent={data.content}
            initialTitle={data.title}
            initialDescription={data.description}
            initialMetaTitle={data.metaTitle}
            initialMetaDescription={data.metaDescription}
        />
    );
}
