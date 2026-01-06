import { jobTitles } from '@/lib/data/job-titles';
import { levenshteinDistance } from '@/lib/string-similarity';
import { NextRequest, NextResponse } from 'next/server';

interface JobSuggestion {
    title: string;
    isExactMatch: boolean;
    isUserQuery?: boolean;
    isPrefixMatch?: boolean;
    similarityScore?: number;
}

type ApiResponse = {
    suggestions: JobSuggestion[];
    error?: string;
};

function calculateSimilarity(str1: string, str2: string): number {
    const maxLength = Math.max(str1.length, str2.length);
    if (maxLength === 0) return 1.0;

    const distance = levenshteinDistance(str1, str2);

    return 1.0 - (distance / maxLength);
}

export async function GET(request: NextRequest): Promise<NextResponse<ApiResponse>> {
    const url = new URL(request.url);
    const query = url.searchParams.get('query')?.toLowerCase().trim() || '';

    if (query.length < 2) {
        return NextResponse.json({ suggestions: [] });
    }

    const results: JobSuggestion[] = [];
    let exactMatch = false;

    jobTitles.forEach(jobTitle => {
        const jobTitleLower = jobTitle.toLowerCase().trim();

        if (jobTitleLower === query) {
            results.push({
                title: jobTitle,
                isExactMatch: true
            });
            exactMatch = true;
        }
        else if (jobTitleLower.startsWith(query)) {
            results.push({
                title: jobTitle,
                isExactMatch: false,
                isPrefixMatch: true
            });
        }
        else if (jobTitleLower.includes(query)) {
            results.push({
                title: jobTitle,
                isExactMatch: false,
                isPrefixMatch: false
            });
        }
        else {
            const similarity = calculateSimilarity(query, jobTitleLower);
            if (similarity > 0.7) {
                results.push({
                    title: jobTitle,
                    isExactMatch: false,
                    isPrefixMatch: false,
                    similarityScore: similarity
                });
            }
        }
    });

    results.sort((a, b) => {
        if (a.isExactMatch && !b.isExactMatch) return -1;
        if (!a.isExactMatch && b.isExactMatch) return 1;

        if ((a as any).isPrefixMatch && !(b as any).isPrefixMatch) return -1;
        if (!(a as any).isPrefixMatch && (b as any).isPrefixMatch) return 1;

        if ((a as any).isPrefixMatch && (b as any).isPrefixMatch) {
            return a.title.length - b.title.length;
        }

        if (a.title.toLowerCase().includes(query) && b.title.toLowerCase().includes(query)) {
            return a.title.toLowerCase().indexOf(query) - b.title.toLowerCase().indexOf(query);
        }

        const aSimilarity = (a as any).similarityScore || calculateSimilarity(query, a.title.toLowerCase());
        const bSimilarity = (b as any).similarityScore || calculateSimilarity(query, b.title.toLowerCase());

        return bSimilarity - aSimilarity;
    });

    const limitedResults = results.slice(0, 10);

    return NextResponse.json({
        suggestions: limitedResults,
        isPopularJob: exactMatch
    });
}