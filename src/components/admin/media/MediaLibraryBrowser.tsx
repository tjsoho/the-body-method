"use client";

/* ************************************************************
                        NOTES
   The media library.

   Two tabs across the top, photos and films, because the two are
   picked for different slots and mixing them in one grid made it
   easy to drop a video into a photo field by mistake.

   Inside a tab there are two sources, shown as groups in the one
   grid:

   1. The files shipped with the site, baked into
      src/data/site-images.ts and src/data/site-videos.ts at build
      time. They are always there, need no network call and
      cannot be deleted by accident.
   2. "Uploads", whatever has been added through this panel. They
      live in the Supabase `site-images` bucket, which despite the
      name now holds films too.

   The same component is the picker inside a field and the
   browsable library at /admin/media. `onSelect` is what tells
   them apart: with it, every tile offers Select; without it,
   every tile offers Copy path instead.

   Films are capped on the way in. The heroes that shipped are
   about 5MB for 37 seconds, so anything far past that is a file
   straight off a camera and would make a slow hero rather than a
   good one. The cap is here rather than at the bucket so the
   message can say what to do about it.
************************************************************ */

/* ************************************************************
                        IMPORTS
************************************************************ */
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Check, Copy, Trash2, Upload } from "lucide-react";
import { supabase } from "@/lib/supabase";
import { siteImages } from "@/data/site-images";
import { siteVideos } from "@/data/site-videos";
import { inputClass } from "@/components/admin/_shared/form-primitives";

/* ************************************************************
                        TYPES
************************************************************ */
export type ImageUsage = {
    url: string;
    usedIn: { mobile?: boolean; desktop?: boolean; other?: string[] };
};

export type MediaKind = "image" | "video";

type Tile = {
    /** Storage object name. Only uploads have one, so only they delete. */
    name?: string;
    url: string;
    label: string;
    group: string;
    kind: MediaKind;
};

type Props = {
    /** Supplied in picker mode. Receives the chosen public URL. */
    onSelect?: (url: string) => void;
    /** Highlights images already placed somewhere on the site. */
    currentUsage?: ImageUsage[];
    /** Which tab to open on. The field being filled decides it. */
    initialKind?: MediaKind;
    /** The value the field already holds, marked in the grid. */
    selectedUrl?: string;
};

/* ************************************************************
                        CONSTANTS
************************************************************ */
const VIDEO_EXTENSIONS = [".mp4", ".webm", ".mov", ".m4v"];

/** Roughly three times the films that shipped, which is slow but usable. */
const MAX_VIDEO_BYTES = 15 * 1024 * 1024;

const ACCEPT: Record<MediaKind, string> = {
    image: "image/*",
    video: "video/mp4,video/webm,video/quicktime",
};

/** A year. The file name carries a timestamp, so it never goes stale. */
const UPLOAD_CACHE_SECONDS = "31536000";

/* Uploads are addressed through /media on this domain, not straight off
   Supabase. next.config.ts rewrites that path to the bucket and caches
   it hard, so the site's own CDN serves repeat visitors and the bucket
   is not billed for every view. Anything already saved as a full
   Supabase URL keeps working untouched. */
function mediaPath(objectName: string) {
    return `/media/${encodeURI(objectName)}`;
}

/* ************************************************************
                        HELPERS
************************************************************ */
export function isVideoUrl(url: string) {
    const path = url.split("?")[0].toLowerCase();
    return VIDEO_EXTENSIONS.some((ext) => path.endsWith(ext));
}

const SITE_TILES: Tile[] = [
    ...siteImages.map((image) => ({ ...image, kind: "image" as const })),
    ...siteVideos.map((video) => ({ ...video, kind: "video" as const })),
];

/** "1763-hero-shot.jpg" reads better as "Hero shot". */
function labelFromFileName(name: string) {
    const stem = name.replace(/\.[^.]+$/, "").replace(/^\d+-[a-z0-9]{4,8}-?/i, "");
    const words = (stem || name).replace(/[-_]+/g, " ").trim();
    return words.charAt(0).toUpperCase() + words.slice(1);
}

function formatMb(bytes: number) {
    return `${(bytes / 1024 / 1024).toFixed(1)}MB`;
}

/* ************************************************************
                        RENDER
************************************************************ */
export default function MediaLibraryBrowser({
    onSelect,
    currentUsage = [],
    initialKind = "image",
    selectedUrl,
}: Props) {
    const [kind, setKind] = useState<MediaKind>(initialKind);
    const [query, setQuery] = useState("");
    const [uploads, setUploads] = useState<Tile[]>([]);
    const [isLoading, setIsLoading] = useState(false);
    const [isUploading, setIsUploading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [copied, setCopied] = useState<string | null>(null);
    const fileInputRef = useRef<HTMLInputElement>(null);

    /* ---------- the Supabase bucket ---------- */
    const loadUploads = useCallback(async () => {
        setIsLoading(true);
        setError(null);
        try {
            const limit = 100;
            let offset = 0;
            const files: { name: string }[] = [];

            // The bucket list is paged, so keep asking until it runs dry.
            for (;;) {
                const { data, error: listError } = await supabase.storage
                    .from("site-images")
                    .list("", {
                        limit,
                        offset,
                        sortBy: { column: "created_at", order: "desc" },
                    });

                if (listError) throw listError;
                if (!data || data.length === 0) break;

                files.push(...data);
                if (data.length < limit) break;
                offset += limit;
            }

            setUploads(
                files.map((file) => ({
                    name: file.name,
                    url: mediaPath(file.name),
                    label: labelFromFileName(file.name),
                    group: "Uploads",
                    kind: isVideoUrl(file.name) ? "video" : "image",
                })),
            );
        } catch (caught) {
            console.error("Media library could not read the bucket:", caught);
            setError(
                "Could not reach the upload bucket. The files shipped with the site are still available below.",
            );
        } finally {
            setIsLoading(false);
        }
    }, []);

    useEffect(() => {
        loadUploads();
    }, [loadUploads]);

    /* ---------- actions ---------- */
    const handleUpload = async (
        event: React.ChangeEvent<HTMLInputElement>,
    ) => {
        const files = event.target.files;
        if (!files || files.length === 0) return;

        // Say which file is wrong and what to do, rather than letting the
        // bucket refuse it with something nobody can act on.
        const tooBig = Array.from(files).find(
            (file) =>
                isVideoUrl(file.name) && file.size > MAX_VIDEO_BYTES,
        );
        if (tooBig) {
            setError(
                `${tooBig.name} is ${formatMb(tooBig.size)}. Films need to be under ${formatMb(MAX_VIDEO_BYTES)} or the page will be slow to load. Export it at 1080p and try again, or send it over and it can be compressed for you.`,
            );
            if (fileInputRef.current) fileInputRef.current.value = "";
            return;
        }

        setIsUploading(true);
        setError(null);

        try {
            const added = await Promise.all(
                Array.from(files).map(async (file) => {
                    const ext =
                        file.name.split(".").pop()?.toLowerCase() ??
                        (kind === "video" ? "mp4" : "jpg");
                    const stem = file.name
                        .replace(/\.[^.]+$/, "")
                        .toLowerCase()
                        .replace(/[^a-z0-9]+/g, "-")
                        .replace(/^-+|-+$/g, "")
                        .slice(0, 48);
                    const objectName = `${Date.now()}-${stem || kind}.${ext}`;

                    const { error: uploadError } = await supabase.storage
                        .from("site-images")
                        .upload(objectName, file, {
                            cacheControl: UPLOAD_CACHE_SECONDS,
                            upsert: true,
                        });

                    if (uploadError) throw uploadError;

                    return {
                        name: objectName,
                        url: mediaPath(objectName),
                        label: labelFromFileName(objectName),
                        group: "Uploads",
                        kind: isVideoUrl(objectName) ? "video" : "image",
                    } satisfies Tile;
                }),
            );

            setUploads((prev) => [...added, ...prev]);
            if (added[0]) setKind(added[0].kind);
        } catch (caught) {
            console.error("Upload failed:", caught);
            const message =
                caught instanceof Error ? caught.message : "Try again.";
            setError(`That did not upload. ${message}`);
        } finally {
            setIsUploading(false);
            if (fileInputRef.current) fileInputRef.current.value = "";
        }
    };

    const handleDelete = async (tile: Tile) => {
        if (!tile.name) return;
        if (
            !window.confirm(
                `Delete ${tile.label}? Any page still using it will show a gap.`,
            )
        ) {
            return;
        }

        setError(null);
        const { error: removeError } = await supabase.storage
            .from("site-images")
            .remove([tile.name]);

        if (removeError) {
            console.error("Delete failed:", removeError);
            setError("Could not delete that file.");
            return;
        }

        setUploads((prev) => prev.filter((item) => item.name !== tile.name));
    };

    const handleCopy = async (url: string) => {
        try {
            await navigator.clipboard.writeText(url);
            setCopied(url);
            window.setTimeout(() => setCopied(null), 1600);
        } catch {
            setError("Could not copy to the clipboard.");
        }
    };

    /* ---------- the grid ---------- */
    const allTiles = useMemo(
        () => [...uploads, ...SITE_TILES],
        [uploads],
    );

    const counts = useMemo(
        () => ({
            image: allTiles.filter((tile) => tile.kind === "image").length,
            video: allTiles.filter((tile) => tile.kind === "video").length,
        }),
        [allTiles],
    );

    const groups = useMemo(() => {
        const needle = query.trim().toLowerCase();
        const matching = allTiles.filter((tile) => {
            if (tile.kind !== kind) return false;
            if (!needle) return true;
            return (
                tile.label.toLowerCase().includes(needle) ||
                tile.url.toLowerCase().includes(needle)
            );
        });

        const byGroup = new Map<string, Tile[]>();
        for (const tile of matching) {
            const bucket = byGroup.get(tile.group);
            if (bucket) bucket.push(tile);
            else byGroup.set(tile.group, [tile]);
        }

        // Uploads first: it is the one group that changes.
        return [...byGroup.entries()].sort(([a], [b]) =>
            a === "Uploads" ? -1 : b === "Uploads" ? 1 : a.localeCompare(b),
        );
    }, [allTiles, kind, query]);

    const total = groups.reduce((sum, [, items]) => sum + items.length, 0);

    return (
        <div className="flex flex-col min-h-0 flex-1">
            {/* Kind + search */}
            <div className="shrink-0 border-b border-[rgba(18,23,23,0.10)] bg-white px-4 py-3 space-y-3">
                <div className="flex flex-wrap items-center gap-2">
                    <div className="rounded-xl border border-[rgba(18,23,23,0.10)] bg-[#fafaf7] p-1 flex gap-1">
                        <SourceTab
                            label="Photos"
                            count={counts.image}
                            isActive={kind === "image"}
                            onClick={() => setKind("image")}
                        />
                        <SourceTab
                            label="Films"
                            count={counts.video}
                            isActive={kind === "video"}
                            onClick={() => setKind("video")}
                        />
                    </div>

                    <div className="flex-1 min-w-[180px]">
                        <input
                            type="search"
                            value={query}
                            onChange={(event) => setQuery(event.target.value)}
                            placeholder="Search by name"
                            className={inputClass}
                        />
                    </div>

                    <button
                        type="button"
                        onClick={() => fileInputRef.current?.click()}
                        disabled={isUploading}
                        className="inline-flex items-center gap-1.5 rounded-full border border-brand-green bg-brand-green px-4 py-2 text-xs font-bold text-white transition-colors hover:bg-brand-green/90 disabled:opacity-60"
                    >
                        <Upload className="w-3.5 h-3.5" />
                        {isUploading
                            ? "Uploading"
                            : kind === "video"
                              ? "Upload film"
                              : "Upload photo"}
                    </button>
                    <input
                        ref={fileInputRef}
                        type="file"
                        accept={ACCEPT[kind]}
                        multiple={kind === "image"}
                        onChange={handleUpload}
                        className="hidden"
                    />
                </div>

                <p className="text-[11px] text-brand-black/50">
                    {kind === "video"
                        ? `Films for the hero at the top of a page. Keep them under ${formatMb(MAX_VIDEO_BYTES)}.`
                        : "Photography for anywhere on the site."}{" "}
                    {total} shown.
                </p>

                {error && (
                    <p className="text-[11px] font-medium text-amber-700 bg-amber-50 border border-amber-200 rounded-lg px-2.5 py-1.5">
                        {error}
                    </p>
                )}
            </div>

            {/* Tiles */}
            <div className="flex-1 min-h-0 overflow-y-auto bg-[#fafaf7] px-4 py-4 space-y-6">
                {isLoading && total === 0 ? (
                    <p className="text-sm text-brand-black/50 py-10 text-center">
                        Loading the library
                    </p>
                ) : total === 0 ? (
                    <div className="py-16 text-center">
                        <p className="text-sm font-semibold text-brand-black">
                            Nothing here yet
                        </p>
                        <p className="mt-1 text-xs text-brand-black/55">
                            {query
                                ? "Nothing matches that search."
                                : kind === "video"
                                  ? "Upload a film to use it on a hero."
                                  : "Upload a photo to get started."}
                        </p>
                    </div>
                ) : (
                    groups.map(([group, items]) => (
                        <section key={group}>
                            <h3 className="mb-2 text-[10px] font-semibold uppercase tracking-[0.18em] text-brand-black/50">
                                {group}
                                <span className="ml-2 font-normal tracking-normal normal-case text-brand-black/35">
                                    {items.length}
                                </span>
                            </h3>
                            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
                                {items.map((tile) => (
                                    <MediaTile
                                        key={tile.url}
                                        tile={tile}
                                        isSelected={tile.url === selectedUrl}
                                        inUse={currentUsage.some(
                                            (usage) => usage.url === tile.url,
                                        )}
                                        isCopied={copied === tile.url}
                                        onSelect={onSelect}
                                        onCopy={handleCopy}
                                        onDelete={
                                            tile.name
                                                ? () => handleDelete(tile)
                                                : undefined
                                        }
                                    />
                                ))}
                            </div>
                        </section>
                    ))
                )}
            </div>
        </div>
    );
}

/* ************************************************************
                        PARTS
************************************************************ */
function SourceTab({
    label,
    count,
    isActive,
    onClick,
}: {
    label: string;
    count: number;
    isActive: boolean;
    onClick: () => void;
}) {
    return (
        <button
            type="button"
            onClick={onClick}
            aria-pressed={isActive}
            className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors ${
                isActive
                    ? "bg-brand-green text-white shadow-sm"
                    : "text-brand-black/65 hover:bg-brand-green/10 hover:text-brand-black"
            }`}
        >
            {label}
            <span
                className={`ml-1.5 font-normal ${isActive ? "text-white/70" : "text-brand-black/40"}`}
            >
                {count}
            </span>
        </button>
    );
}

function MediaTile({
    tile,
    isSelected,
    inUse,
    isCopied,
    onSelect,
    onCopy,
    onDelete,
}: {
    tile: Tile;
    isSelected: boolean;
    inUse: boolean;
    isCopied: boolean;
    onSelect?: (url: string) => void;
    onCopy: (url: string) => void;
    onDelete?: () => void;
}) {
    return (
        <figure
            className={`group relative m-0 overflow-hidden rounded-xl border bg-white transition-colors ${
                isSelected
                    ? "border-brand-green ring-2 ring-brand-green/40"
                    : inUse
                      ? "border-brand-green"
                      : "border-[rgba(18,23,23,0.10)] hover:border-brand-green/60"
            }`}
        >
            <div className="relative aspect-[4/3] bg-[#f1efe9]">
                {tile.kind === "video" ? (
                    <video
                        src={tile.url}
                        muted
                        loop
                        playsInline
                        preload="metadata"
                        onMouseEnter={(event) => {
                            void event.currentTarget.play().catch(() => {});
                        }}
                        onMouseLeave={(event) => {
                            event.currentTarget.pause();
                            event.currentTarget.currentTime = 0;
                        }}
                        className="absolute inset-0 h-full w-full object-cover"
                    />
                ) : (
                    /* eslint-disable-next-line @next/next/no-img-element */
                    <img
                        src={tile.url}
                        alt={tile.label}
                        loading="lazy"
                        className="absolute inset-0 h-full w-full object-cover"
                    />
                )}

                {isSelected ? (
                    <span className="absolute left-2 top-2 rounded-full bg-brand-green px-2 py-0.5 text-[10px] font-semibold text-white">
                        Selected
                    </span>
                ) : inUse ? (
                    <span className="absolute left-2 top-2 rounded-full bg-brand-green px-2 py-0.5 text-[10px] font-semibold text-white">
                        In use
                    </span>
                ) : null}

                {tile.kind === "video" && (
                    <span className="absolute right-2 top-2 rounded-full bg-brand-black/70 px-2 py-0.5 text-[10px] font-semibold text-white">
                        Film
                    </span>
                )}

                <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 bg-brand-black/70 opacity-0 transition-opacity group-hover:opacity-100 focus-within:opacity-100">
                    {onSelect && (
                        <button
                            type="button"
                            onClick={() => onSelect(tile.url)}
                            className="rounded-full bg-brand-green px-4 py-1.5 text-xs font-bold text-white hover:bg-brand-green/90"
                        >
                            {isSelected ? "Keep this one" : "Select"}
                        </button>
                    )}
                    <div className="flex gap-2">
                        <button
                            type="button"
                            onClick={() => onCopy(tile.url)}
                            title="Copy path"
                            className="inline-flex items-center gap-1 rounded-full border border-white/40 px-3 py-1 text-[11px] font-semibold text-white hover:bg-white/15"
                        >
                            {isCopied ? (
                                <Check className="w-3 h-3" />
                            ) : (
                                <Copy className="w-3 h-3" />
                            )}
                            {isCopied ? "Copied" : "Copy path"}
                        </button>
                        {onDelete && (
                            <button
                                type="button"
                                onClick={onDelete}
                                title="Delete from uploads"
                                className="inline-flex items-center gap-1 rounded-full border border-red-300/60 bg-red-600/80 px-3 py-1 text-[11px] font-semibold text-white hover:bg-red-600"
                            >
                                <Trash2 className="w-3 h-3" />
                                Delete
                            </button>
                        )}
                    </div>
                </div>
            </div>

            <figcaption className="px-2.5 py-2">
                <p className="truncate text-[11px] font-semibold text-brand-black">
                    {tile.label}
                </p>
                <p className="truncate font-mono text-[10px] text-brand-black/45">
                    {tile.url}
                </p>
            </figcaption>
        </figure>
    );
}
