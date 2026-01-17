/**
 * Skip Link Component
 * Allows keyboard users to skip navigation and jump to main content
 */
export function SkipLink({ href = '#main-content', children = 'Skip to content' }: { href?: string; children?: string }) {
    return (
        <a
            href={href}
            className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-50 focus:px-4 focus:py-2 focus:bg-orange-color focus:text-white focus:rounded-md focus:shadow-lg"
        >
            {children}
        </a>
    );
}
