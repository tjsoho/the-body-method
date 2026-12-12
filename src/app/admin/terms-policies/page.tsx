/* ************************************************************
   /admin/terms-policies : the Terms + Policies editor.
************************************************************ */

import LegalInputs from "@/components/admin/legal/LegalInputs";
import { loadEditorData } from "@/utils/admin-page";
import type { LegalContent } from "@/config/legal";
import { TERMS_POLICIES_SLUG, termsPoliciesFallbackData } from "@/app/terms-policies/_config";

export const dynamic = "force-dynamic";
export const revalidate = 0;

export default async function Page() {
    const data = await loadEditorData<LegalContent>(
        TERMS_POLICIES_SLUG,
        termsPoliciesFallbackData,
    );

    return (
        <LegalInputs
            slug={TERMS_POLICIES_SLUG}
            pageTitle="Terms + Policies"
            urlPath="/terms-policies"
            initialContent={data.content}
            initialTitle={data.title}
            initialDescription={data.description}
            initialMetaTitle={data.metaTitle}
            initialMetaDescription={data.metaDescription}
        />
    );
}
