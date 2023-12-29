import { NextResponse } from "next/server";
import { Logger } from 'next-axiom';
export const dynamic = 'force-dynamic' // defaults to auto

export async function GET(request: Request, { params } : any) {

    if(params?.email) {
        const msg = '[SignUp] ' + params?.email ; 
        const log = new Logger();

        console.log(msg);
        log.debug('Signup', { email: params?.email });
        return NextResponse.json({message: msg})
    }
    return NextResponse.json({message: 'OK'})
} 
export async function POST(request: Request) {
    const formData = await request.formData();
    const msg = '[SignUp] ' + formData.get('email'); 
    const log = new Logger();

    console.log(msg);
    log.debug('Signup', { email: formData.get('email') });
    NextResponse.json(msg, { status: 201 })
    return NextResponse.json({ message: msg }, { status: 201 })
}