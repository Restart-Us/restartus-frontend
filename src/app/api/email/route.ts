import { NextResponse } from "next/server";

export const dynamic = 'force-dynamic'; // defaults to auto

export async function POST(request: Request) {
    const data = await request.json();

    // const apiKey = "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";
    /**
     * RESTARTUS FRONTEND KEY
     */
    const apiKey = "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";

    try {
        const response = await fetch("https://api.brevo.com/v3/contacts", {
            method: 'POST',
            headers: {
                "api-key": apiKey,
                "Content-Type": "application/json"
            },
            body: JSON.stringify(data),
        });
        const result = await response.json();
        return NextResponse.json(result);

    } catch (error) {
        console.error('Error:', error);
    }




}
