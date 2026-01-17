/**
 * API Configuration and Headers
 */

export const API_CONFIG = {
    GITHUB: {
        // Rate limits: 60/hour without token, 5000/hour with token
        RATE_LIMIT_UNAUTHENTICATED: 60,
        RATE_LIMIT_AUTHENTICATED: 5000,
        HEADERS: {
            Accept: 'application/vnd.github.v3+json',
            ...(process.env.GITHUB_TOKEN && {
                Authorization: `token ${process.env.GITHUB_TOKEN}`,
            }),
        },
    },
    OPEN_LIBRARY: {
        HEADERS: {
            Accept: 'application/json',
        },
    },
} as const;

export const PAGINATION_CONFIG = {
    BLOG_POSTS_PER_PAGE: 10,
    PROJECTS_PER_PAGE: 12,
    RELATED_POSTS_COUNT: 5,
    LATEST_POSTS_HOME: 3,
    NEWS_ITEMS_HOME: 5,
} as const;

export const TIMEOUTS = {
    GITHUB_API: 5000, // 5 seconds
    EXTERNAL_API: 10000, // 10 seconds
    DEBOUNCE_SEARCH: 300, // 300ms
} as const;
