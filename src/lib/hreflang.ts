/**
 * Utility function to generate hreflang metadata for Next.js 13 Metadata API
 */

export type Locale = 'en' | 'pt' | 'es' | 'zh'

const SUPPORTED_LOCALES: Locale[] = ['en', 'pt', 'es', 'zh']
const BASE_URL = 'https://restartus.org'
const DEFAULT_LOCALE: Locale = 'en'

/**
 * Generates hreflang alternates for the current path in Next.js 13 Metadata API format
 * 
 * @param currentPath - The current path without locale prefix
 * @returns Alternates object for Next.js metadata
 */
export function generateHreflangAlternates(currentPath: string) {
    // Ensure path starts with a slash if not empty
    if (currentPath && !currentPath.startsWith('/')) {
        currentPath = `/${currentPath}`
    }

    // Remove trailing slash except for root path
    if (currentPath !== '/' && currentPath.endsWith('/')) {
        currentPath = currentPath.slice(0, -1)
    }

    // Generate canonical URL (using default locale)
    const defaultPath = currentPath
    const canonical = defaultPath

    // Generate language alternates
    const languages: Record<string, string> = {}

    // Add language-specific alternates
    SUPPORTED_LOCALES.forEach(locale => {
        const path = locale === DEFAULT_LOCALE ? currentPath : `/${locale}${currentPath}`
        languages[locale] = path
    })

    return {
        canonical,
        languages
    }
}