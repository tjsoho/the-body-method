/* ************************************************************
   GENERATED FILE. Do not edit by hand.

   Written by scripts/build-image-manifest.mjs from the contents
   of public/video. Regenerate with:

       npm run images:manifest

   These are the films shipped with the site. They sit under the
   Videos tab in the media library next to anything uploaded, so
   a hero can be pointed at one without a deploy.
************************************************************ */

export type SiteVideo = {
    /** Public path, ready to drop straight into a <video src>. */
    url: string;
    /** Human label shown under the thumbnail in the media library. */
    label: string;
    /** Folder the file sits in, used to group the grid. */
    group: string;
};

export const siteVideos: SiteVideo[] = [
    {
        "url": "/video/hero-loop-desktop.mp4",
        "label": "Hero loop desktop",
        "group": "Video"
    },
    {
        "url": "/video/hero-loop-mobile.mp4",
        "label": "Hero loop mobile",
        "group": "Video"
    }
];
