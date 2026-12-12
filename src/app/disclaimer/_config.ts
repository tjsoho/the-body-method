/* ************************************************************
   /disclaimer content and fallback copy.

   Disclaimer, carried across from the previous Squarespace site
   word for word. Nothing here was rewritten: the only changes
   are where a bold marker sits relative to a line break, which
   the site's rich text needs on its own line.

   Every field is editable at /admin/disclaimer, and a saved value
   wins over what is written here. The section ids are the
   anchors old inbound links point at, so leave them alone.
************************************************************ */

import type { LegalPageProps } from "@/config/legal";

export const DISCLAIMER_SLUG = "disclaimer";

export const disclaimerFallbackData: LegalPageProps = {
    slug: "disclaimer",
    title: "Disclaimer | The Body Method",
    description: "The limits of the information published on The Body Method's website, and why it does not take the place of professional or medical advice.",
    content: {
        hero: {
            heading: "Disclaimer",
            lines: [],
            emphasisLine: "",
        },
        intro: "",
        jumpToLabel: "",
        sections: [
            {
                id: "disclaimer",
                navLabel: "",
                heading: "",
                lede: "",
                body: "All care is taken in the preparation of the information and published materials on this site. The Body Method does not make any representations or give any warranties about its accuracy, reliability, completeness or suitability for any particular purpose. To the extent permissible by law, The Body Method will not be liable for any expenses, losses, damages (including indirect or consequential damages) or costs which might be incurred as a result of the information being inaccurate or incomplete in any way and for any reason.\n\nWhile we make every effort to make sure the information in this website is accurate and informative, the information does not take the place of professional or medical advice.\n\nDo not use our information:\n\nto diagnose, treat, cure or prevent any disease\n\nfor therapeutic purposes\n\nas a substitute for the advice of a health professional.\n\nWe do not accept any liability for any injury, loss or damage caused by use of the information provided in our website.\n\nThis site may contain hypertext links, frames or other references to other parties and their websites. The Body Method cannot control the contents of those other sites, and make no warranty about the accuracy, timeliness or subject matter of the material located on those sites. The Body Method do not necessarily approve of, endorse, or sponsor any content or material on such sites. The Body Method make no warranties or representations that material on other websites to which this website is linked does not infringe the intellectual property rights of any person anywhere in the world.\n\nThe Body Method are not, and must not be taken to be, authorising infringement of any intellectual property rights contained in material or other sites by linking or allowing links to, this website to such material on other sites.\n\nIf you have any concerns regarding the content of the Website, [please contact The Body Method](/contact).",
            },
        ],
        footnote: "",
    },
};
