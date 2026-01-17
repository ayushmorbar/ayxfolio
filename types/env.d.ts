/**
 * Environment Variables Type Definitions
 * Provides type safety for process.env
 */

// eslint-disable-next-line @typescript-eslint/no-unused-vars
declare namespace NodeJS {
    interface ProcessEnv {
        // Site Configuration
        NEXT_PUBLIC_SITE_URL?: string;

        // Giscus Comments
        NEXT_PUBLIC_GISCUS_REPO?: string;
        NEXT_PUBLIC_GISCUS_REPO_ID?: string;
        NEXT_PUBLIC_GISCUS_CATEGORY?: string;
        NEXT_PUBLIC_GISCUS_CATEGORY_ID?: string;

        // Analytics
        NEXT_PUBLIC_GA_ID?: string;

        // GitHub
        GITHUB_TOKEN?: string;

        // Newsletter
        NEXT_PUBLIC_NEWSLETTER_ENDPOINT?: string;

        // Feature Flags
        NEXT_PUBLIC_ENABLE_SEARCH?: string;
        NEXT_PUBLIC_ENABLE_COMMENTS?: string;
        NEXT_PUBLIC_ENABLE_ANALYTICS?: string;

        // Development
        DEBUG?: string;
        ANALYZE?: string;
    }
}

export { };
