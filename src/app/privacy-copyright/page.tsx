/* ************************************************************
   /privacy-copyright : the privacy policy and copyright.

   Sarah's copy, carried across from the previous site word for
   word. The layout is the shared legal renderer, so this page,
   the privacy page and the disclaimer all read the same way.

   Editable at /admin/privacy-copyright. Fallback copy in ./_config.
************************************************************ */

import type { Metadata } from "next";
import LegalPage from "@/components/core/LegalPage";
import getPage from "@/server-actions/page";
import { buildPageMetadata } from "@/utils/seo";
import type { LegalPageProps } from "@/config/legal";
import { PRIVACY_COPYRIGHT_SLUG, privacyCopyrightFallbackData } from "./_config";

export const dynamic = "force-dynamic";
export const revalidate = 0;

export async function generateMetadata(): Promise<Metadata> {
    return buildPageMetadata(PRIVACY_COPYRIGHT_SLUG);
}

export default async function Page() {
    const page = await getPage<LegalPageProps>(
        PRIVACY_COPYRIGHT_SLUG,
        privacyCopyrightFallbackData,
    );

    return <LegalPage content={page.content} />;
}
