import { NextResponse } from "next/server";

export async function GET(request: Request, { params } : any) {
    return NextResponse.json({message: 'OK'})
} 
export async function POST(request: Request) {
    const formData = await request.formData();
    const msg = '[Signup ' + formData.get('email') + ']'; 
    return NextResponse.json({message: msg }, {status: 200})   
}
