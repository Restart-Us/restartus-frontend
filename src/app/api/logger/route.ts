import { NextResponse } from "next/server";
export const dynamic = 'force-dynamic' // defaults to auto

export async function GET(request: Request, { params } : any) {

    if(params?.email) {
        const msg = '[SignUp] ' + params?.email ; 

        console.log(msg);
        return NextResponse.json({message: msg})
    }
    return NextResponse.json({message: 'OK'})
} 
export async function POST(request: Request) {
    const formData = await request.formData();
    const msg = '[SignUp] ' + formData.get('email'); 

    console.log(msg);
    NextResponse.json(msg, { status: 201 })
    return NextResponse.json({ message: msg }, { status: 201 })
}