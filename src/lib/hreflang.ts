/**
 * Utility function to generate hreflang metadata for Next.js
 */

export type Locale = 'en' | 'pt' | 'es' | 'zh'

const SUPPORTED_LOCALES: Locale[] = ['en', 'pt', 'es', 'zh']
const BASE_URL = 'https://restartus.org'
const DEFAULT_LOCALE: Locale = 'en'

export interface AlternateLink {
    url: string
    title?: string
    hreflang?: string
}

/**
 * Generates hreflang alternate links for the current path
 * 
 * @param currentPath - The current path without locale prefix
 * @returns An object with alternates property for Next.js metadata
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

    // Generate alternative URLs for each locale
    const alternates: Record<string, AlternateLink> = {}

    // Add x-default (points to default locale)
    const defaultPath = DEFAULT_LOCALE === 'en' ? currentPath : `/${DEFAULT_LOCALE}${currentPath}`
    alternates['x-default'] = {
        url: `${BASE_URL}${defaultPath === '/' ? '' : defaultPath}`,
        hreflang: 'x-default'
    }

    // Add locale-specific alternates
    SUPPORTED_LOCALES.forEach(locale => {
        const path = locale === 'en' ? currentPath : `/${locale}${currentPath}`
        alternates[locale] = {
            url: `${BASE_URL}${path === '/' ? '' : path}`,
            hreflang: locale
        }
    })

    return { alternates }
}