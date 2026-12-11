/* ************************************************************
   Builds src/data/site-images.ts from public/images, and
   src/data/site-videos.ts from public/video.

   The admin media library needs to offer the photography that is
   already shipped with the site, not just whatever has been
   uploaded to Supabase. Reading public/ with fs at request time
   is not safe on a serverless host, because only traced files
   reach the function, so the list is baked into a module instead.

   Runs automatically before every build (see the prebuild script)
   and the result is committed, so `next dev` has it too. Add a
   photo to public/images and run:

       npm run images:manifest

   The video list is what the admin media library offers under
   its Videos tab, so a film dropped into public/video becomes
   pickable on every hero without a code change beyond this.
************************************************************ */

import { readdir, writeFile } from "node:fs/promises";
import { join, posix, relative, sep } from "node:path";

const ROOT = process.cwd();
const IMAGES_DIR = join(ROOT, "public", "images");
const VIDEOS_DIR = join(ROOT, "public", "video");
const OUT = join(ROOT, "src", "data", "site-images.ts");
const VIDEO_OUT = join(ROOT, "src", "data", "site-videos.ts");

const EXTENSIONS = [".jpg", ".jpeg", ".png", ".webp", ".avif", ".gif", ".svg"];
const VIDEO_EXTENSIONS = [".mp4", ".webm", ".mov"];

/** Every matching file under a directory, deepest paths included. */
async function walk(dir, extensions) {
    let entries;
    try {
        entries = await readdir(dir, { withFileTypes: true });
    } catch {
        return [];
    }

    const found = [];
    for (const entry of entries) {
        const full = join(dir, entry.name);
        if (entry.isDirectory()) {
            found.push(...(await walk(full, extensions)));
            continue;
        }
        const lower = entry.name.toLowerCase();
        if (!extensions.some((ext) => lower.endsWith(ext))) continue;
        found.push(full);
    }
    return found;
}

/** "tbm-placeholders/hero-studios.jpg" turns into "Hero studios". */
function labelFor(url) {
    const base = url.split("/").pop() ?? url;
    const stem = base.replace(/\.[^.]+$/, "");
    const words = stem.replace(/[-_]+/g, " ").trim();
    return words.charAt(0).toUpperCase() + words.slice(1);
}

/** "tbm-placeholders" turns into "Tbm placeholders"; "/video/x.mp4" into "Video". */
function groupFor(url) {
    const parts = url.split("/").filter(Boolean);
    const folder = parts.length > 1 ? parts[parts.length - 2] : "images";
    const words = folder.replace(/[-_]+/g, " ").trim();
    return words.charAt(0).toUpperCase() + words.slice(1);
}

/** Absolute paths turn into the public URLs the browser asks for. */
function toEntries(files) {
    return files
        .map(
            (full) =>
                "/" +
                relative(join(ROOT, "public"), full).split(sep).join(posix.sep),
        )
        .sort((a, b) => a.localeCompare(b))
        .map((url) => ({ url, label: labelFor(url), group: groupFor(url) }));
}

const images = toEntries(await walk(IMAGES_DIR, EXTENSIONS));
const videos = toEntries(await walk(VIDEOS_DIR, VIDEO_EXTENSIONS));

const body = `/* ************************************************************
   GENERATED FILE. Do not edit by hand.

   Written by scripts/build-image-manifest.mjs from the contents
   of public/images. Regenerate with:

       npm run images:manifest
************************************************************ */

export type SiteImage = {
    /** Public path, ready to drop straight into an <img src>. */
    url: string;
    /** Human label shown under the thumbnail in the media library. */
    label: string;
    /** Folder the file sits in, used to group the grid. */
    group: string;
};

export const siteImages: SiteImage[] = ${JSON.stringify(images, null, 4)};
`;

const videoBody = `/* ************************************************************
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

export const siteVideos: SiteVideo[] = ${JSON.stringify(videos, null, 4)};
`;

await writeFile(OUT, body, "utf8");
await writeFile(VIDEO_OUT, videoBody, "utf8");
console.log(`site-images.ts: ${images.length} images from public/images`);
console.log(`site-videos.ts: ${videos.length} videos from public/video`);
