import { notFound } from 'next/navigation';
import deepmerge from 'deepmerge';

type Messages = Record<string, any>;

/**
 * Loads and merges translation messages from multiple sources
 * @param locale - The locale to load (pt, en, es, zh)
 * @returns Merged translation messages
 */
export async function loadMessages(locale: string): Promise<Messages> {
    try {
        // Load main smartcities translations
        const mainMessages = (await import(`@/smart-cities/messages/${locale}.json`)).default;

        // Load all solution translations for this locale
        const solutionSlugs = [
            'ai-as-a-service',
            'data-as-a-service',
            'ai-workforce-intel-dashboards',
            'smart-workforce-infrastructure',
            'jobmod-citizen-app'
        ];

        const solutionMessages: Record<string, any> = {};

        for (const slug of solutionSlugs) {
            try {
                const solutionContent = (await import(`@/messages/solutions/${locale}/${slug}.json`)).default;
                solutionMessages[slug] = solutionContent;
            } catch (error) {
                console.warn(`Failed to load solution ${slug} for locale ${locale}:`, error);
            }
        }

        // Merge solutions back into Solutions namespace
        // Use arrayMerge to preserve arrays instead of concatenating them
        const mergedMessages = deepmerge(mainMessages, {
            Solutions: solutionMessages
        }, {
            arrayMerge: (_destinationArray, sourceArray) => sourceArray
        });

        return mergedMessages;
    } catch (error) {
        console.error(`Failed to load messages for locale ${locale}:`, error);
        notFound();
    }
}
