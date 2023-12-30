import { NextRequest, NextResponse } from "next/server";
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
    const data = await request.text() 
    const json = JSON.parse(data)
    return NextResponse.json(json)
  }