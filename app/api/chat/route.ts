
import { NextResponse } from 'next/server';

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { message } = body;

    // In a real application, you would process the message and
    // probably store it before starting the streaming.
    console.log('Received message:', message);

    // For now, we just acknowledge the request and the client will
    // separately connect to the streaming endpoint.
    return NextResponse.json({ success: true, message: "Request received" });

  } catch (error) {
    console.error('Error in chat API:', error);
    return new NextResponse('Internal Server Error', { status: 500 });
  }
}
