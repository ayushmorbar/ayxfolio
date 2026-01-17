/**
 * Social Link Utilities
 * Centralized social link generation and icon mapping
 */

import { siteConfig } from '@/lib/config/site';
import type { SiteConfig } from '@/lib/config/site';

export type SocialPlatform = keyof SiteConfig['socials'];

/**
 * Social platform metadata
 */
const SOCIAL_PLATFORMS = {
    email: {
        name: 'Email',
        icon: 'ti ti-mail',
        getUrl: (value: string) => `mailto:${value}`,
        ariaLabel: 'Email',
    },
    github: {
        name: 'GitHub',
        icon: 'ti ti-brand-github',
        getUrl: (value: string) => `https://github.com/${value}`,
        ariaLabel: 'GitHub profile',
    },
    linkedin: {
        name: 'LinkedIn',
        icon: 'ti ti-brand-linkedin',
        getUrl: (value: string) => `https://linkedin.com/in/${value}`,
        ariaLabel: 'LinkedIn profile',
    },
    twitter: {
        name: 'Twitter',
        icon: 'ti ti-brand-twitter',
        getUrl: (value: string) => `https://twitter.com/${value}`,
        ariaLabel: 'Twitter profile',
    },
    scholar: {
        name: 'Google Scholar',
        icon: 'ai ai-google-scholar',
        getUrl: (value: string) => `https://scholar.google.com/citations?user=${value}`,
        ariaLabel: 'Google Scholar profile',
    },
    orcid: {
        name: 'ORCID',
        icon: 'ai ai-orcid',
        getUrl: (value: string) => `https://orcid.org/${value}`,
        ariaLabel: 'ORCID profile',
    },
    researchgate: {
        name: 'ResearchGate',
        icon: 'ai ai-researchgate',
        getUrl: (value: string) => `https://www.researchgate.net/profile/${value}`,
        ariaLabel: 'ResearchGate profile',
    },
    semanticscholar: {
        name: 'Semantic Scholar',
        icon: 'ai ai-semantic-scholar',
        getUrl: (value: string) => `https://www.semanticscholar.org/author/${value}`,
        ariaLabel: 'Semantic Scholar profile',
    },
    medium: {
        name: 'Medium',
        icon: 'ti ti-brand-medium',
        getUrl: (value: string) => `https://medium.com/@${value}`,
        ariaLabel: 'Medium profile',
    },
    youtube: {
        name: 'YouTube',
        icon: 'ti ti-brand-youtube',
        getUrl: (value: string) => `https://youtube.com/@${value}`,
        ariaLabel: 'YouTube channel',
    },
    instagram: {
        name: 'Instagram',
        icon: 'ti ti-brand-instagram',
        getUrl: (value: string) => `https://instagram.com/${value}`,
        ariaLabel: 'Instagram profile',
    },
    facebook: {
        name: 'Facebook',
        icon: 'ti ti-brand-facebook',
        getUrl: (value: string) => `https://facebook.com/${value}`,
        ariaLabel: 'Facebook profile',
    },
    telegram: {
        name: 'Telegram',
        icon: 'ti ti-brand-telegram',
        getUrl: (value: string) => `https://t.me/${value}`,
        ariaLabel: 'Telegram',
    },
    wechat: {
        name: 'WeChat',
        icon: 'ti ti-brand-wechat',
        getUrl: () => '#', // WeChat uses QR code modal
        ariaLabel: 'WeChat',
    },
    // Additional platforms that might be in siteConfig
    inspirehep: {
        name: 'InspireHEP',
        icon: 'ai ai-inspire',
        getUrl: (value: string) => `https://inspirehep.net/authors/${value}`,
        ariaLabel: 'InspireHEP profile',
    },
    mastodon: {
        name: 'Mastodon',
        icon: 'ti ti-brand-mastodon',
        getUrl: (value: string) => value, // Full URL
        ariaLabel: 'Mastodon profile',
    },
    spotify: {
        name: 'Spotify',
        icon: 'ti ti-brand-spotify',
        getUrl: (value: string) => `https://open.spotify.com/user/${value}`,
        ariaLabel: 'Spotify profile',
    },
    soundcloud: {
        name: 'SoundCloud',
        icon: 'ti ti-brand-soundcloud',
        getUrl: (value: string) => `https://soundcloud.com/${value}`,
        ariaLabel: 'SoundCloud profile',
    },
    rss: {
        name: 'RSS',
        icon: 'ti ti-rss',
        getUrl: () => '/feed.xml',
        ariaLabel: 'RSS Feed',
    },
} as const;

type PlatformKey = keyof typeof SOCIAL_PLATFORMS;

/**
 * Get social link data for a platform
 */
export function getSocialLink(platform: SocialPlatform) {
    const value = siteConfig.socials[platform];
    if (!value) return null;

    // Check if platform exists in our metadata
    if (!(platform in SOCIAL_PLATFORMS)) return null;

    const platformData = SOCIAL_PLATFORMS[platform as PlatformKey];

    return {
        platform,
        value: String(value),
        url: platformData.getUrl(String(value)),
        icon: platformData.icon,
        name: platformData.name,
        ariaLabel: platformData.ariaLabel,
    };
}

/**
 * Get all configured social links
 */
export function getAllSocialLinks() {
    return Object.keys(siteConfig.socials)
        .map((platform) => getSocialLink(platform as SocialPlatform))
        .filter((link): link is NonNullable<typeof link> => link !== null);
}

/**
 * Check if a social platform is configured
 */
export function hasSocialLink(platform: SocialPlatform): boolean {
    return !!siteConfig.socials[platform];
}
