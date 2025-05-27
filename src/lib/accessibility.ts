
/**
 * Accessibility utilities for improving website accessibility
 */

/**
 * Announces a message to screen readers
 * 
 * @param message - Message to announce
 * @param politeness - ARIA live region politeness setting
 */
export function announce(message: string, politeness: "polite" | "assertive" = "polite"): void {
  if (typeof document === 'undefined') return;
  
  // Create or get the live region element
  let liveRegion = document.getElementById(`sr-live-region-${politeness}`);
  
  if (!liveRegion) {
    liveRegion = document.createElement("div");
    liveRegion.id = `sr-live-region-${politeness}`;
    liveRegion.setAttribute("aria-live", politeness);
    liveRegion.setAttribute("class", "sr-only");
    liveRegion.setAttribute("role", politeness === "assertive" ? "alert" : "status");
    document.body.appendChild(liveRegion);
  }
  
  // Clear the region first (for some screen readers)
  liveRegion.textContent = "";
  
  // Set the message after a small delay
  setTimeout(() => {
    if (liveRegion) liveRegion.textContent = message;
  }, 50);
  
  // Clear the message after 5 seconds
  setTimeout(() => {
    if (liveRegion) liveRegion.textContent = "";
  }, 5000);
}

/**
 * Checks if a color has sufficient contrast against a background color
 * 
 * @param foreground - Foreground color in hex format (e.g., "#ffffff")
 * @param background - Background color in hex format (e.g., "#000000")
 * @param largeText - Whether the text is large (>= 18pt or >= 14pt bold)
 * @returns Whether the contrast ratio meets WCAG AA standards
 */
export function hasEnoughContrast(
  foreground: string,
  background: string,
  largeText = false
): boolean {
  const ratio = getContrastRatio(foreground, background);
  return largeText ? ratio >= 3 : ratio >= 4.5;
}

/**
 * Gets the contrast ratio between two colors
 * 
 * @param foreground - Foreground color in hex format (e.g., "#ffffff")
 * @param background - Background color in hex format (e.g., "#000000")
 * @returns Contrast ratio (1-21)
 */
export function getContrastRatio(foreground: string, background: string): number {
  const fgLuminance = getLuminance(foreground);
  const bgLuminance = getLuminance(background);
  
  const lighter = Math.max(fgLuminance, bgLuminance);
  const darker = Math.min(fgLuminance, bgLuminance);
  
  return (lighter + 0.05) / (darker + 0.05);
}

/**
 * Gets the relative luminance of a color
 * 
 * @param color - Color in hex format (e.g., "#ffffff")
 * @returns Relative luminance (0-1)
 */
function getLuminance(color: string): number {
  const rgb = hexToRgb(color);
  if (!rgb) return 0;
  
  const { r, g, b } = rgb;
  
  const [rs, gs, bs] = [r, g, b].map(c => {
    const value = c / 255;
    return value <= 0.03928
      ? value / 12.92
      : Math.pow((value + 0.055) / 1.055, 2.4);
  });
  
  return 0.2126 * rs + 0.7152 * gs + 0.0722 * bs;
}

/**
 * Converts a hex color to RGB
 * 
 * @param hex - Color in hex format (e.g., "#ffffff")
 * @returns RGB color object or null if invalid
 */
function hexToRgb(hex: string): { r: number; g: number; b: number } | null {
  const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
  return result
    ? {
        r: parseInt(result[1], 16),
        g: parseInt(result[2], 16),
        b: parseInt(result[3], 16)
      }
    : null;
}

/**
 * Checks if a text is readable on a given background color
 * 
 * @param text - Text to check
 * @param backgroundColor - Background color in hex format (e.g., "#ffffff")
 * @param fontSize - Font size in pixels
 * @param isBold - Whether the text is bold
 * @returns Whether the text is readable
 */
export function isTextReadable(
  text: string,
  backgroundColor: string,
  fontSize: number,
  isBold = false
): boolean {
  const textColor = getTextColor(backgroundColor);
  const isLargeText = fontSize >= 18 || (fontSize >= 14 && isBold);
  
  return hasEnoughContrast(textColor, backgroundColor, isLargeText);
}

/**
 * Gets the recommended text color for a given background color
 * 
 * @param backgroundColor - Background color in hex format (e.g., "#ffffff")
 * @returns Recommended text color in hex format
 */
export function getTextColor(backgroundColor: string): string {
  const luminance = getLuminance(backgroundColor);
  return luminance > 0.5 ? "#000000" : "#ffffff";
}

/**
 * Checks if a page is keyboard navigable
 * 
 * @returns Whether the page is keyboard navigable
 */
export function isKeyboardNavigable(): boolean {
  if (typeof document === 'undefined') return false;
  
  const interactiveElements = document.querySelectorAll('a, button, input, select, textarea, [tabindex]:not([tabindex="-1"])');
  
  // Check if there are any interactive elements
  if (interactiveElements.length === 0) return false;
  
  // Check if any interactive elements have a negative tab index
  for (let i = 0; i < interactiveElements.length; i++) {
    const element = interactiveElements[i] as HTMLElement;
    
    // Check if the element is visible and not disabled
    const style = window.getComputedStyle(element);
    const isVisible = style.display !== 'none' && style.visibility !== 'hidden' && style.opacity !== '0';
    const isDisabled = element.hasAttribute('disabled');
    
    if (isVisible && !isDisabled && element.tabIndex < 0) {
      return false;
    }
  }
  
  return true;
}

/**
 * Checks if a page has proper heading structure
 * 
 * @returns Whether the page has proper heading structure
 */
export function hasProperHeadingStructure(): boolean {
  if (typeof document === 'undefined') return false;
  
  const headings = Array.from(document.querySelectorAll('h1, h2, h3, h4, h5, h6'));
  
  // Check if there is at least one h1
  if (!headings.some(h => h.tagName === 'H1')) return false;
  
  // Check if headings are in order
  let previousLevel = 0;
  
  for (const heading of headings) {
    const currentLevel = parseInt(heading.tagName.substring(1), 10);
    
    // Heading levels should not skip (e.g., h1 to h3)
    if (currentLevel > previousLevel + 1 && previousLevel !== 0) {
      return false;
    }
    
    previousLevel = currentLevel;
  }
  
  return true;
}
