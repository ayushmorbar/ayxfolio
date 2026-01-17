import { cn } from '@/lib/utils/cn';
import type { ReactNode } from 'react';

export interface BadgeProps {
    children: ReactNode;
    variant?: 'default' | 'primary' | 'success' | 'warning' | 'error' | 'outline';
    size?: 'sm' | 'md' | 'lg';
    className?: string;
}

const variantStyles = {
    default: 'bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300',
    primary: 'bg-orange-color/10 text-orange-color border border-orange-color/20',
    success: 'bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400',
    warning: 'bg-yellow-100 dark:bg-yellow-900/30 text-yellow-700 dark:text-yellow-400',
    error: 'bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-400',
    outline:
        'bg-transparent border border-gray-300 dark:border-gray-700 text-gray-700 dark:text-gray-300',
};

const sizeStyles = {
    sm: 'px-2 py-0.5 text-xs',
    md: 'px-2.5 py-1 text-sm',
    lg: 'px-3 py-1.5 text-base',
};

/**
 * Badge Component
 * Reusable badge for labels, tags, and status indicators
 *
 * @example
 * ```tsx
 * <Badge variant="primary">Featured</Badge>
 * <Badge variant="success" size="sm">Published</Badge>
 * ```
 */
export function Badge({ children, variant = 'default', size = 'sm', className }: BadgeProps) {
    return (
        <span
            className={cn(
                'inline-flex items-center rounded-md font-medium transition-colors',
                variantStyles[variant],
                sizeStyles[size],
                className
            )}
        >
            {children}
        </span>
    );
}
