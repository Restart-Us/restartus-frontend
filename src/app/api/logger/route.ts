import { NextResponse } from "next/server";

export async function GET(request: Request, { params } : any) {
    return NextResponse.json({message: 'OK'})
} 
export async function POST(request: Request) {
    const formData = await request.formData();    
    return NextResponse.json({message: 'Signup ' + formData.get('email') })   
}
