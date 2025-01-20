import { NextResponse } from "next/server";
export const dynamic = 'force-dynamic' // defaults to auto
export const runtime = 'edge';

export async function GET(request: Request, { params }: any) {

    return NextResponse.json({ message: 'OK' })

}


export async function POST(request: Request) {

    return NextResponse.json([])

}
