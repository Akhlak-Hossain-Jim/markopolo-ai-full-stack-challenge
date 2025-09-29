

import { StreamingPayload, StreamingEvent } from '@/lib/types';

export const dynamic = 'force-dynamic';

function sleep(ms: number) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

async function* generateEvents(): AsyncGenerator<StreamingPayload> {
  const events: StreamingEvent[] = ["audience_identified", "channel_selected", "message_crafted", "campaign_ready"];
  const dataSources = ["google-ads", "shopify", "facebook-pixel"];

  for (const eventType of events) {
    await sleep(1000);
    yield {
      timestamp: new Date().toISOString(),
      eventType,
      campaign: {},
      metadata: {
        confidence: Math.random(),
        reasoning: `This is a mock reasoning for ${eventType}.`,
        dataSourcesUsed: dataSources.slice(0, Math.floor(Math.random() * dataSources.length) + 1),
      },
    };
  }
}

export async function GET() {
  console.log("[/api/stream] GET request received.");
  const stream = new ReadableStream({
    async start(controller) {
      const encoder = new TextEncoder();
      for await (const event of generateEvents()) {
        try {
          const data = `data: ${JSON.stringify(event)}\n\n`;
          console.log(`[/api/stream] Enqueuing event: ${event.eventType}`);
          controller.enqueue(encoder.encode(data));
        } catch (error) {
          console.error("[/api/stream] Error enqueuing event:", error);
          controller.error(error);
        }
      }
      console.log("[/api/stream] All events generated, closing stream.");
      controller.close();
    },
  });

  return new Response(stream, {
    headers: {
      'Content-Type': 'text/event-stream',
      'Cache-Control': 'no-cache',
      'Connection': 'keep-alive',
    },
  });
}

