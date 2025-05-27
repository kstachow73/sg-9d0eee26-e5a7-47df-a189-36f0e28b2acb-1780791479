
/**
 * Safely executes a function only in the browser environment
 * to prevent hydration errors with browser-specific APIs.
 * 
 * @param callback Function to execute only on the client side
 * @param fallbackValue Value to return during server-side rendering
 */
export function executeOnClient<T>(callback: () => T, fallbackValue: T): T {
  if (typeof window === "undefined") {
    return fallbackValue;
  }
  return callback();
}

/**
 * Creates a browser-only Image object to prevent hydration errors
 * 
 * @returns An Image object or null if on server
 */
export function createBrowserImage(): HTMLImageElement | null {
  return executeOnClient(() => new Image(), null);
}

/**
 * Safely accesses window properties only in the browser environment
 * 
 * @param accessor Function to access window properties
 * @param fallbackValue Value to return during server-side rendering
 */
export function safelyAccessWindow<T>(accessor: () => T, fallbackValue: T): T {
  return executeOnClient(accessor, fallbackValue);
}
