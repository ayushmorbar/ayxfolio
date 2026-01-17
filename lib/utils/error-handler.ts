/**
 * Error Handling Utilities
 * Centralized error handling and logging
 */

/**
 * Log error to console in development, optionally to external service in production
 */
export function logError(error: unknown, context?: string) {
    const errorMessage = error instanceof Error ? error.message : String(error);
    const errorStack = error instanceof Error ? error.stack : undefined;

    if (process.env.NODE_ENV === 'development') {
        console.error(`[Error${context ? ` in ${context}` : ''}]:`, errorMessage);
        if (errorStack) {
            console.error('Stack:', errorStack);
        }
    } else {
        // In production, you might want to send to an error tracking service
        // Example: Sentry, LogRocket, etc.
        console.error(errorMessage);
    }
}

/**
 * Handle API fetch errors with consistent error messages
 */
export async function handleFetchError(response: Response, context?: string): Promise<never> {
    const errorData = await response.json().catch(() => ({ message: response.statusText }));
    const errorMessage = errorData.message || `HTTP ${response.status}: ${response.statusText}`;

    logError(new Error(errorMessage), context);
    throw new Error(errorMessage);
}

/**
 * Safe async wrapper that catches and logs errors
 */
export async function safeAsync<T>(
    fn: () => Promise<T>,
    fallback: T,
    context?: string
): Promise<T> {
    try {
        return await fn();
    } catch (error) {
        logError(error, context);
        return fallback;
    }
}

/**
 * Extract error message from unknown error type
 */
export function getErrorMessage(error: unknown): string {
    if (error instanceof Error) return error.message;
    if (typeof error === 'string') return error;
    return 'An unknown error occurred';
}

/**
 * Check if error is a specific type
 */
export function isNetworkError(error: unknown): boolean {
    if (error instanceof Error) {
        return (
            error.message.includes('fetch') ||
            error.message.includes('network') ||
            error.message.includes('ECONNREFUSED')
        );
    }
    return false;
}

/**
 * Retry a function with exponential backoff
 */
export async function retryWithBackoff<T>(
    fn: () => Promise<T>,
    maxRetries = 3,
    initialDelay = 1000
): Promise<T> {
    let lastError: unknown;

    for (let i = 0; i < maxRetries; i++) {
        try {
            return await fn();
        } catch (error) {
            lastError = error;
            if (i < maxRetries - 1) {
                const delay = initialDelay * Math.pow(2, i);
                await new Promise((resolve) => setTimeout(resolve, delay));
            }
        }
    }

    throw lastError;
}
