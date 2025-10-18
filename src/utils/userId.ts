/**
 * Utility functions for managing unique user IDs per session
 */

/**
 * Generates a UUID v4 string
 */
function generateUUID(): string {
    return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, function (c) {
        const r = Math.random() * 16 | 0;
        const v = c === 'x' ? r : (r & 0x3 | 0x8);
        return v.toString(16);
    });
}

/**
 * Gets or creates a unique user ID for the current session
 * The ID is stored in sessionStorage so it persists across page refreshes
 * but is unique for each browser session
 */
export function getSessionUserId(): string {
    if (typeof window === 'undefined') {
        // Server-side rendering fallback
        return 'temp-user-id';
    }

    const storageKey = 'wheretonext-user-id';
    let userId = sessionStorage.getItem(storageKey);

    if (!userId) {
        userId = generateUUID();
        sessionStorage.setItem(storageKey, userId);
    }

    return userId;
}

/**
 * Clears the current session user ID
 * Useful for testing or when you want to force a new user session
 */
export function clearSessionUserId(): void {
    if (typeof window !== 'undefined') {
        sessionStorage.removeItem('wheretonext-user-id');
    }
}
