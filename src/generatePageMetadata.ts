// generatePageMetadata.ts
import "server-only";
import type {Metadata} from "next";
import {buildOgImageUrlFromPageInput, OgImageInput} from "./renderOgImage";

/**
 * Your extended Metadata type that includes both:
 * - All native Next.js `Metadata` fields
 * - Your structured SEO fields for internal generation
 */
export interface PageSeoInput extends Metadata {
    /** Site-wide brand or app name */
    baseUrl: string; // Base URL of the site to create absolute canonical URLs
    siteName: string;

    /** Page title (also used as og:title / twitter:title) */
    title: string;

    /** Meta description / og:description */
    description: string;

    /** Canonical path like "/product" or "/blog/post" */
    canonicalPath: string;

    /** Optional custom image; fallback → generated ImageResponse */
    imageUrl?: string;
    socialImage?: Partial<OgImageInput>;

    /** OpenGraph / Twitter overrides */
    ogTitle?: string | null;
    ogDescription?: string | null;
    ogType?: "website" | "article";

    /** Locale for OpenGraph (default en_US) */
    locale?: string | null;
}

type GenerateInput =
    | PageSeoInput
    | ((ctx: { params?: any; searchParams?: any }) => Promise<PageSeoInput>);

/* --------------------------- main generate fn ---------------------------- */

export function generatePageMetadata(data: GenerateInput) {
    return async function generateMetadata(ctx: {
        params?: any;
        searchParams?: any;
    }): Promise<Metadata> {
        // resolve user input (object or async function)
        const raw = typeof data === "function" ? await data(ctx) : data;

        // Priority: socialImage (dynamic) > imageUrl (static) > nothing
        if (raw.socialImage) {
            raw.imageUrl = buildOgImageUrlFromPageInput(raw);
        }

        // emit the Metadata object
        return completedMetadata(raw);
    };
}

function completedMetadata(input: PageSeoInput): Metadata {
    const canonical = input.canonicalPath
        ? toAbsoluteUrl(input.baseUrl, input.canonicalPath)
        : undefined;

    return {
        title: input.title,
        description: input.description,
        alternates: canonical ? {canonical} : undefined,
        openGraph: {
            title: input.title,
            description: input.ogDescription || input.description,
            url: canonical,
            siteName: input.siteName,
            type: input.ogType || "website",
            locale: input.locale || "en_US",
            ...(input.imageUrl && {images: input.imageUrl}),
        },
        twitter: {
            card: "summary_large_image",
            title: input.title,
            description: input.description,
            ...(input.imageUrl && {images: input.imageUrl}),
        },
    };
}

/* ----------------------------- Helpers ----------------------------- */

function toAbsoluteUrl(baseUrl: string, path: string): string {
    const cleanBase = baseUrl.replace(/\/+$/, ""); // remove trailing slash
    const cleanPath = toPageUri(path);
    return `${cleanBase}${cleanPath}`;
}

function toPageUri(input: string | null | undefined) {
    let s = (input ?? "").trim();
    if (!s) return "/";
    if (!s.startsWith("/")) s = `/${s}`;
    if (!s.endsWith("/")) s = `${s}/`;
    return s.replace(/\/{2,}/g, "/");
}