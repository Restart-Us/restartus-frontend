import { NextResponse } from "next/server";
import { NextApiResponse } from 'next'
import { Logger } from 'next-axiom';
export const dynamic = 'force-dynamic' // defaults to auto

export async function GET(request: Request, { params } : any) {
    return NextResponse.json({message: 'OK'})
} 
export async function POST(request: Request) {
    const formData = await request.formData();
    const msg = '[SignUp] ' + formData.get('email'); 
    const log = new Logger();

    log.debug('Signup', { email: formData.get('email') });
    return NextResponse.json({ message: msg }, { status: 201 })
}