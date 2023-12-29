import { NextResponse } from "next/server";

export const dynamic = 'force-dynamic' // defaults to auto

export async function GET(request: Request, { params } : any) {
    return NextResponse.json({message: 'OK'})
} 
export async function POST(request: Request) {
    const formData = await request.formData();
    const msg = '[SignUp] ' + formData.get('email'); 
    return NextResponse.json({ message: msg }, { status: 201 })
}