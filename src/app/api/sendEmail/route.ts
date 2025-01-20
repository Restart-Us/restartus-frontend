import { NextRequest, NextResponse } from 'next/server'
import { instance } from './instance'
export const runtime = 'edge';

export async function POST(req: NextRequest): Promise<NextResponse> {
  try {
    const body = await req.json()

    const response = await instance.post('smtp/email', body)

    return NextResponse.json(response.data, { status: 200 })
  } catch (error: any) {
    return NextResponse.json(
      {
        message: error.response?.data?.message || 'Erro ao processar a solicitação'
      },
      { status: error.response?.status || 500 }
    )
  }
}
