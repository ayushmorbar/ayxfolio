/**
 * Site Configuration Validation
 * Zod schemas for runtime validation of siteConfig
 */

import { z } from 'zod';

/**
 * Social links schema
 */
export const socialsSchema = z.object({
    email: z.string().email().optional(),
    github: z.string().min(1).optional(),
    linkedin: z.string().min(1).optional(),
    twitter: z.string().min(1).optional(),
    scholar: z.string().min(1).optional(),
    orcid: z.string().regex(/^\d{4}-\d{4}-\d{4}-\d{3}[0-9X]$/).optional(),
    researchgate: z.string().min(1).optional(),
    semanticscholar: z.string().min(1).optional(),
    medium: z.string().min(1).optional(),
    youtube: z.string().min(1).optional(),
    instagram: z.string().min(1).optional(),
    facebook: z.string().min(1).optional(),
    telegram: z.string().min(1).optional(),
    wechat: z.string().min(1).optional(),
    rss: z.string().min(1).optional(),
});

/**
 * Giscus configuration schema
 */
export const giscusSchema = z.object({
    repo: z.string().min(1, 'Giscus repo is required'),
    repoId: z.string().min(1, 'Giscus repoId is required'),
    category: z.string().default('Comments'),
    categoryId: z.string().min(1, 'Giscus categoryId is required'),
    mapping: z.enum(['pathname', 'url', 'title', 'og:title']).default('title'),
    strict: z.boolean().default(true),
    reactionsEnabled: z.boolean().default(true),
    inputPosition: z.enum(['top', 'bottom']).default('bottom'),
    theme: z.object({
        light: z.string().default('light'),
        dark: z.string().default('dark_dimmed'),
    }),
    emitMetadata: z.boolean().default(false),
    lang: z.string().default('en'),
});

/**
 * Features configuration schema
 */
export const featuresSchema = z.object({
    blog: z.object({
        enabled: z.boolean().default(true),
        showLatestOnHome: z.boolean().default(true),
        postsPerPage: z.number().min(1).default(10),
    }),
    publications: z.object({
        enabled: z.boolean().default(true),
        showSelectedOnHome: z.boolean().default(true),
    }),
    projects: z.object({
        enabled: z.boolean().default(true),
    }),
    news: z.object({
        enabled: z.boolean().default(true),
        showOnHome: z.boolean().default(true),
    }),
    search: z.boolean().default(true),
    darkMode: z.boolean().default(true),
    progressBar: z.boolean().default(true),
});

/**
 * Complete site configuration schema
 */
export const siteConfigSchema = z.object({
    // Basic Info
    title: z.string().min(1, 'Site title is required'),
    firstName: z.string().min(1, 'First name is required'),
    middleName: z.string().optional(),
    lastName: z.string().min(1, 'Last name is required'),
    description: z.string().min(1, 'Site description is required'),
    url: z.string().url('Valid site URL is required'),
    lang: z.string().default('en'),
    keywords: z.array(z.string()).default([]),

    // Socials
    socials: socialsSchema,

    // Features
    features: featuresSchema,

    // Comments (optional)
    giscus: giscusSchema.optional(),

    // Analytics (optional)
    google_analytics: z.string().regex(/^G-[A-Z0-9]+$/).optional(),

    // Theme
    maxWidth: z.string().default('930px'),
    navbarFixed: z.boolean().default(true),
    footerFixed: z.boolean().default(true),

    // Contact
    contactNote: z.string().optional(),
});

/**
 * Validate site configuration
 * @throws {z.ZodError} if validation fails
 */
export function validateSiteConfig(config: unknown) {
    return siteConfigSchema.parse(config);
}

/**
 * Safely validate site configuration
 * Returns validation result with error details
 */
export function safeParseSiteConfig(config: unknown) {
    return siteConfigSchema.safeParse(config);
}

export type SiteConfigSchema = z.infer<typeof siteConfigSchema>;
