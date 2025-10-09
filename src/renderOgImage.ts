import "server-only";
import {ImageResponse} from "next/og";
import type {ImageResponseOptions} from "next/server";
import type {ReactElement} from "react";
import {PageSeoInput} from "./generatePageMetadata";
import {DefaultOgImage} from "./DefaultOgImage";

const DEFAULT_SIZE = {width: 1200, height: 630} as const;
const OG_IMAGE_API_ROUTE = "og-image";

/* -------------------------------------------------------------------------- */
/*                                   Types                                    */
/* -------------------------------------------------------------------------- */
export type OgImageInput = {
    siteName: string;
    title: string;
    description?: string | null;
    apiRoute?: string;
};
export type OgImageRenderFn = (props: OgImageInput) => ReactElement;

/* -------------------------------------------------------------------------- */
/*                               Helper Methods                               */

/* -------------------------------------------------------------------------- */

function buildOgImageQuery(input: OgImageInput) {
    const p = new URLSearchParams();
    for (const [k, v] of Object.entries(input)) {
        if (v != null && v !== "") p.set(k, String(v));
    }
    return p.toString();
}

function resolveFromRequest(req: Request): OgImageInput {
    const url = new URL(req.url);
    const q = url.searchParams;

    return {
        siteName: q.get("siteName") || "Site Name",
        title: q.get("title") ?? "Page Title",
        description: q.get("description") || undefined
    };
}

/** Build a relative /api/social-image URL from resolved page data. */
export function buildOgImageUrlFromPageInput(page: PageSeoInput) {
    const socialImage = page.socialImage;

    // If the page has a social image, use it.
    // Otherwise, use the page title and description.
    const input: OgImageInput = {
        siteName: socialImage?.siteName || page.siteName,
        title: socialImage?.title || page.title,
        description: socialImage?.description === null ? null : socialImage?.description ?? page.description,
    };

    const apiRoute = socialImage?.apiRoute || OG_IMAGE_API_ROUTE;

    return `/api/${apiRoute}?${buildOgImageQuery(input)}`;
}

/** Main function */
export function renderOgImage(
    req: Request,
    render?: OgImageRenderFn,
    options?: ImageResponseOptions
): Promise<ImageResponse>;
export function renderOgImage(
    input: OgImageInput,
    render?: OgImageRenderFn,
    options?: ImageResponseOptions
): Promise<ImageResponse>;
export async function renderOgImage(
    arg: Request | OgImageInput,
    render?: OgImageRenderFn,
    options?: ImageResponseOptions
): Promise<ImageResponse> {
    const input = arg instanceof Request ? resolveFromRequest(arg) : arg;
    const jsx = (render ?? DefaultOgImage)(input);

    const {
        width = DEFAULT_SIZE.width,
        height = DEFAULT_SIZE.height,
        ...rest
    } = options ?? {};

    return new ImageResponse(jsx, {width, height, ...rest});
}
