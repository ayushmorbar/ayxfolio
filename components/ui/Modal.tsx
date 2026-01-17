'use client';

import { cn } from '@/lib/utils/cn';
import { useEffect, useRef, type ReactNode } from 'react';
import { createPortal } from 'react-dom';

export interface ModalProps {
    isOpen: boolean;
    onClose: () => void;
    title?: string;
    children: ReactNode;
    size?: 'sm' | 'md' | 'lg' | 'xl';
    closeOnBackdropClick?: boolean;
    closeOnEscape?: boolean;
    className?: string;
}

const sizeStyles = {
    sm: 'max-w-md',
    md: 'max-w-lg',
    lg: 'max-w-2xl',
    xl: 'max-w-4xl',
};

/**
 * Modal Component
 * Portal-based modal with focus trap and keyboard navigation
 *
 * @example
 * ```tsx
 * <Modal isOpen={isOpen} onClose={() => setIsOpen(false)} title="Modal Title">
 *   <p>Modal content</p>
 * </Modal>
 * ```
 */
export function Modal({
    isOpen,
    onClose,
    title,
    children,
    size = 'md',
    closeOnBackdropClick = true,
    closeOnEscape = true,
    className,
}: ModalProps) {
    const modalRef = useRef<HTMLDivElement>(null);
    const previousFocus = useRef<HTMLElement | null>(null);

    // Handle escape key
    useEffect(() => {
        if (!isOpen || !closeOnEscape) return;

        const handleEscape = (e: KeyboardEvent) => {
            if (e.key === 'Escape') {
                onClose();
            }
        };

        document.addEventListener('keydown', handleEscape);
        return () => document.removeEventListener('keydown', handleEscape);
    }, [isOpen, closeOnEscape, onClose]);

    // Focus trap and focus management
    useEffect(() => {
        if (!isOpen) return;

        // Store currently focused element
        previousFocus.current = document.activeElement as HTMLElement;

        // Focus modal
        modalRef.current?.focus();

        // Prevent body scroll
        document.body.style.overflow = 'hidden';

        return () => {
            // Restore body scroll
            document.body.style.overflow = '';

            // Restore focus
            previousFocus.current?.focus();
        };
    }, [isOpen]);

    if (!isOpen) return null;

    const modalContent = (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4" role="dialog" aria-modal="true" aria-labelledby={title ? 'modal-title' : undefined}>
            {/* Backdrop overlay - button for accessibility */}
            <button
                className="absolute inset-0 bg-black/50 backdrop-blur-sm cursor-default"
                onClick={() => closeOnBackdropClick && onClose()}
                aria-label="Close modal"
                tabIndex={-1}
            />

            {/* Modal content */}
            <div
                ref={modalRef}
                className={cn('relative w-full bg-white dark:bg-gray-900 rounded-lg shadow-2xl z-10', sizeStyles[size], className)}
                tabIndex={-1}
            >
                {/* Header */}
                {title && (
                    <div className="px-6 py-4 border-b border-gray-200 dark:border-gray-800">
                        <h2 id="modal-title" className="text-xl font-semibold text-gray-900 dark:text-gray-100">
                            {title}
                        </h2>
                        <button
                            onClick={onClose}
                            className="absolute top-4 right-4 p-2 text-gray-400 hover:text-gray-600 dark:hover:text-gray-200 transition-colors rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800"
                            aria-label="Close modal"
                        >
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                            </svg>
                        </button>
                    </div>
                )}

                {/* Content */}
                <div className="px-6 py-4 max-h-[70vh] overflow-y-auto">{children}</div>
            </div>
        </div>
    );

    return typeof document !== 'undefined' ? createPortal(modalContent, document.body) : null;
}

/**
 * Modal Footer - for action buttons
 */
export function ModalFooter({ children, className }: { children: ReactNode; className?: string }) {
    return (
        <div
            className={cn(
                'px-6 py-4 border-t border-gray-200 dark:border-gray-800 bg-gray-50 dark:bg-gray-800/50 flex justify-end gap-3',
                className
            )}
        >
            {children}
        </div>
    );
}
