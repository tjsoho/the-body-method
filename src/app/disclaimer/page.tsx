/* ************************************************************
   /disclaimer : the website disclaimer.

   Sarah's copy, carried across from the previous site word for
   word. The layout is the shared legal renderer, so this page,
   the privacy page and the disclaimer all read the same way.

   Editable at /admin/disclaimer. Fallback copy in ./_config.
************************************************************ */

import type { Metadata } from "next";
import LegalPage from "@/components/core/LegalPage";
import getPage from "@/server-actions/page";
import { buildPageMetadata } from "@/utils/seo";
import type { LegalPageProps } from "@/config/legal";
import { DISCLAIMER_SLUG, disclaimerFallbackData } from "./_config";

export const dynamic = "force-dynamic";
export const revalidate = 0;

export async function generateMetadata(): Promise<Metadata> {
    return buildPageMetadata(DISCLAIMER_SLUG);
}

export default async function Page() {
    const page = await getPage<LegalPageProps>(
        DISCLAIMER_SLUG,
        disclaimerFallbackData,
    );

    return <LegalPage content={page.content} />;
}
