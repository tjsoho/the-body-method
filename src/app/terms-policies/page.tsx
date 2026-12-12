/* ************************************************************
   /terms-policies : the terms and conditions.

   Sarah's copy, carried across from the previous site word for
   word. The layout is the shared legal renderer, so this page,
   the privacy page and the disclaimer all read the same way.

   Editable at /admin/terms-policies. Fallback copy in ./_config.
************************************************************ */

import type { Metadata } from "next";
import LegalPage from "@/components/core/LegalPage";
import getPage from "@/server-actions/page";
import { buildPageMetadata } from "@/utils/seo";
import type { LegalPageProps } from "@/config/legal";
import { TERMS_POLICIES_SLUG, termsPoliciesFallbackData } from "./_config";

export const dynamic = "force-dynamic";
export const revalidate = 0;

export async function generateMetadata(): Promise<Metadata> {
    return buildPageMetadata(TERMS_POLICIES_SLUG);
}

export default async function Page() {
    const page = await getPage<LegalPageProps>(
        TERMS_POLICIES_SLUG,
        termsPoliciesFallbackData,
    );

    return <LegalPage content={page.content} />;
}
