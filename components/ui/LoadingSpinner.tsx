import { cn } from '@/lib/utils/cn';

export interface LoadingSpinnerProps {
    size?: 'sm' | 'md' | 'lg';
    className?: string;
}

const sizeStyles = {
    sm: 'w-4 h-4 border-2',
    md: 'w-8 h-8 border-3',
    lg: 'w-12 h-12 border-4',
};

/**
 * Loading Spinner Component
 * Animated loading indicator
 *
 * @example
 * ```tsx
 * <LoadingSpinner size="md" />
 * ```
 */
export function LoadingSpinner({ size = 'md', className }: LoadingSpinnerProps) {
    return (
        <div
            className={cn(
                'inline-block animate-spin rounded-full border-solid border-gray-300 dark:border-gray-700 border-t-orange-color',
                sizeStyles[size],
                className
            )}
            role="status"
            aria-label="Loading"
        >
            <span className="sr-only">Loading...</span>
        </div>
    );
}

/**
 * Loading Spinner with text
 */
export function LoadingWithText({ text = 'Loading...', size = 'md' }: { text?: string; size?: 'sm' | 'md' | 'lg' }) {
    return (
        <div className="flex flex-col items-center justify-center gap-3 p-8">
            <LoadingSpinner size={size} />
            <p className="text-sm text-gray-600 dark:text-gray-400">{text}</p>
        </div>
    );
}
