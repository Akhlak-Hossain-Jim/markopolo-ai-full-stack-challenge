
'use client'

import { useState } from 'react';
import { StreamingPayload } from "@/lib/types";
import { cn } from "@/lib/utils";
import { LoadingIndicator } from "./loading-indicator";
import { ChevronDown, ChevronRight } from 'lucide-react';

interface StreamingOutputProps {
  streamingData: StreamingPayload[];
  isLoading: boolean;
}

const eventCardStyles: Record<string, string> = {
  audience_identified: "text-[hsl(var(--accent-foreground))] bg-[hsl(var(--accent))] border-[hsl(var(--accent))]",
  channel_selected: "text-[hsl(var(--primary))] bg-[hsl(var(--primary)/10%)] border-[hsl(var(--primary)/20%)]",
  message_crafted: "text-[hsl(var(--primary))] bg-[hsl(var(--primary)/10%)] border-[hsl(var(--primary)/20%)]",
  campaign_ready: "text-[hsl(var(--destructive))] bg-[hsl(var(--destructive)/10%)] border-[hsl(var(--destructive)/20%)]",
};

export function StreamingOutput({ streamingData, isLoading }: StreamingOutputProps) {
  const [expandedEvent, setExpandedEvent] = useState<string | null>(null);

  const toggleEvent = (timestamp: string) => {
    setExpandedEvent(prev => (prev === timestamp ? null : timestamp));
  };

  return (
    <div className="mt-4 space-y-3">
      {isLoading && <LoadingIndicator />}
      {streamingData.map(payload => (
        <div key={payload.timestamp}>
          <div 
            className={cn(
              "border rounded-lg p-3 transition-all cursor-pointer hover:shadow-md",
              eventCardStyles[payload.eventType]
            )}
            onClick={() => toggleEvent(payload.timestamp)}
          >
            <div className="flex items-center justify-between">
              <p className="font-semibold capitalize">{payload.eventType.replace('_', ' ')}</p>
              {expandedEvent === payload.timestamp ? <ChevronDown className="h-5 w-5" /> : <ChevronRight className="h-5 w-5" />}
            </div>
          </div>
          {expandedEvent === payload.timestamp && (
            <div className="mt-2 p-3 bg-[hsl(var(--foreground))] text-[hsl(var(--background))] rounded-lg text-xs">
              <pre>{JSON.stringify(payload, null, 2)}</pre>
            </div>
          )}
        </div>
      ))}
    </div>
  );
}
