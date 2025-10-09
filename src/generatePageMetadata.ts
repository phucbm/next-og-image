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
    return async function generateMetadata(ctx: { params?: any; searchParams?: any }): Promise<Metadata> {
        // resolve user input (object or async function)
        const raw = typeof data === "function" ? await data(ctx) : data;

        if (!raw.imageUrl) {
            raw.imageUrl = buildOgImageUrlFromPageInput(raw);
        }

        // emit the Metadata object
        return completedMetadata(raw);
    };
}


function completedMetadata(input: PageSeoInput): Metadata {
    const canonical = input.canonicalPath ? toPageUri(input.canonicalPath) : undefined;

    return {
        title: input.title,
        description: input.description,
        alternates: canonical ? {canonical} : undefined,
        // These are real <meta property="og:*"> tags for link previews,
        // and should reflect the page’s SEO content — NOT the social-image text overrides.
        openGraph: {
            title: input.title,
            description: input.ogDescription || input.description,
            url: canonical,
            siteName: input.siteName,
            type: input.ogType || "website",
            locale: input.locale || "en_US",
            images: input.imageUrl
        },
        twitter: {
            card: "summary_large_image",
            title: input.title,
            description: input.description,
            images: input.imageUrl
        },
    };
}

function toPageUri(input: string | null | undefined) {
    let s = (input ?? "").trim();
    if (!s) return "/";
    if (!s.startsWith("/")) s = `/${s}`;
    if (!s.endsWith("/")) s = `${s}/`;
    return s.replace(/\/{2,}/g, "/");
}
