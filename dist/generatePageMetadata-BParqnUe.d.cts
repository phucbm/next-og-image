import { Metadata } from 'next';
import { ImageResponse } from 'next/og';
import { ImageResponseOptions } from 'next/server';
import { ReactElement } from 'react';

type OgImageInput = {
    siteName: string;
    title: string;
    description?: string | null;
    apiRoute?: string;
};
type OgImageRenderFn = (props: OgImageInput) => ReactElement;
/** Build a relative /api/social-image URL from resolved page data. */
declare function buildOgImageUrlFromPageInput(page: PageSeoInput): string;
/** Main function */
declare function renderOgImage(req: Request, render?: OgImageRenderFn, options?: ImageResponseOptions): Promise<ImageResponse>;
declare function renderOgImage(input: OgImageInput, render?: OgImageRenderFn, options?: ImageResponseOptions): Promise<ImageResponse>;

/**
 * Your extended Metadata type that includes both:
 * - All native Next.js `Metadata` fields
 * - Your structured SEO fields for internal generation
 */
interface PageSeoInput extends Metadata {
    /** Site-wide brand or app name */
    baseUrl: string;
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
type GenerateInput = PageSeoInput | ((ctx: {
    params?: any;
    searchParams?: any;
}) => Promise<PageSeoInput>);
declare function generatePageMetadata(data: GenerateInput): (ctx: {
    params?: any;
    searchParams?: any;
}) => Promise<Metadata>;

export { type OgImageInput as O, type PageSeoInput as P, type OgImageRenderFn as a, buildOgImageUrlFromPageInput as b, generatePageMetadata as g, renderOgImage as r };
