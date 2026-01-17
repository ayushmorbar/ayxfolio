import { cn } from '@/lib/utils/cn';
import type { HTMLAttributes } from 'react';

export interface SkeletonProps extends HTMLAttributes<HTMLDivElement> {
    variant?: 'text' | 'circle' | 'rectangle';
    width?: string | number;
    height?: string | number;
    className?: string;
}

/**
 * Skeleton Loader Component
 * Shows a placeholder while content is loading
 *
 * @example
 * ```tsx
 * <Skeleton variant="text" width="200px" />
 * <Skeleton variant="circle" width="40px" height="40px" />
 * <Skeleton variant="rectangle" height="200px" />
 * ```
 */
export function Skeleton({
    variant = 'rectangle',
    width,
    height,
    className,
    style,
    ...props
}: SkeletonProps) {
    const variantStyles = {
        text: 'h-4',
        circle: 'rounded-full',
        rectangle: 'rounded-md',
    };

    return (
        <div
            className={cn(
                'animate-pulse bg-gray-200 dark:bg-gray-800',
                variantStyles[variant],
                variant === 'text' && 'w-full',
                className
            )}
            style={{
                width,
                height: variant === 'text' ? undefined : height,
                ...style,
            }}
            {...props}
        />
    );
}

/**
 * Skeleton Group - Multiple skeletons in a row
 */
export function SkeletonGroup({ count = 3, className, ...props }: { count?: number; className?: string }) {
    return (
        <div className={cn('space-y-3', className)}>
            {Array.from({ length: count }).map((_, i) => (
                <Skeleton key={i} {...props} />
            ))}
        </div>
    );
}
