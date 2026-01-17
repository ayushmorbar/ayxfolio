import { cn } from '@/lib/utils/cn';
import type { HTMLAttributes, ReactNode } from 'react';

export interface CardProps extends HTMLAttributes<HTMLDivElement> {
    children: ReactNode;
    variant?: 'default' | 'elevated' | 'outline' | 'filled';
    interactive?: boolean;
    className?: string;
}

const variantStyles = {
    default: 'bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800',
    elevated:
        'bg-white dark:bg-gray-900 shadow-lg dark:shadow-gray-900/50 border border-gray-100 dark:border-gray-800',
    outline: 'bg-transparent border-2 border-gray-300 dark:border-gray-700',
    filled: 'bg-gray-50 dark:bg-gray-800 border border-transparent',
};

/**
 * Card Component
 * Generic card container with multiple variants
 *
 * @example
 * ```tsx
 * <Card variant="elevated">
 *   <CardHeader>
 *     <h2>Title</h2>
 *   </CardHeader>
 *   <CardContent>
 *     <p>Content</p>
 *   </CardContent>
 * </Card>
 * ```
 */
export function Card({
    children,
    variant = 'default',
    interactive = false,
    className,
    ...props
}: CardProps) {
    return (
        <div
            className={cn(
                'rounded-lg transition-all',
                variantStyles[variant],
                interactive && 'hover:shadow-xl hover:border-orange-color cursor-pointer',
                className
            )}
            {...props}
        >
            {children}
        </div>
    );
}

/**
 * Card Header
 */
export function CardHeader({
    children,
    className,
    ...props
}: HTMLAttributes<HTMLDivElement>) {
    return (
        <div className={cn('px-6 py-4 border-b border-gray-200 dark:border-gray-800', className)} {...props}>
            {children}
        </div>
    );
}

/**
 * Card Content
 */
export function CardContent({
    children,
    className,
    ...props
}: HTMLAttributes<HTMLDivElement>) {
    return (
        <div className={cn('px-6 py-4', className)} {...props}>
            {children}
        </div>
    );
}

/**
 * Card Footer
 */
export function CardFooter({
    children,
    className,
    ...props
}: HTMLAttributes<HTMLDivElement>) {
    return (
        <div
            className={cn('px-6 py-4 border-t border-gray-200 dark:border-gray-800 bg-gray-50 dark:bg-gray-800/50 rounded-b-lg', className)}
            {...props}
        >
            {children}
        </div>
    );
}
