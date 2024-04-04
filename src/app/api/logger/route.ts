import { NextResponse } from "next/server";
export const dynamic = 'force-dynamic' // defaults to auto
var hasher = require('wordpress-hash-node');
export async function GET(request: Request, { params }: any) {
    if (params?.email) {
        const msg = '[SignUp] ' + params?.email;
        console.log(msg);
        return NextResponse.json({ message: msg })
    }
    return NextResponse.json({ message: 'OK' })

}

export async function OPTIONS() {
    return NextResponse.json(null, { headers: corsHeaders });
  }


export async function POST(request: Request) {

    const data = await request.text()
    const json = JSON.parse(data)
    if (json.data.password) {
        json.data.password = hasher.HashPassword(json.data.password)
    }

    console.log(json);
    return NextResponse.json(json, { headers: corsHeaders });
    


}

export const corsHeaders = {
    "Access-Control-Allow-Origin": "*",
    "Access-Control-Allow-Methods": "POST",
    "Access-Control-Allow-Headers": "Content-Type, Authorization",
  }
