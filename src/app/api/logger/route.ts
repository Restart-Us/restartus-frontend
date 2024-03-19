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


export async function POST(request: Request) {
    console.log('registro')
    const data = await request.text()
    const json = JSON.parse(data)
    if (json.password) {
        json.password = hasher.HashPassword(json.password)
    }
    console.log(json);
    return NextResponse.json(json)

}
