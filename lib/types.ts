
export interface DataSource {
  id: string;
  name: string;
  icon: string;
  description: string;
  connection_indicator: string;
  lastSync?: string;
}

export interface MarketingChannel {
  id: string;
  name: string;
  icon: string;
  description: string;
  enabled_style: string;
}

export type StreamingEvent = 
  | "audience_identified"
  | "channel_selected"
  | "message_crafted"
  | "campaign_ready";

export interface StreamingPayload {
  timestamp: string;
  eventType: StreamingEvent;
  campaign: Partial<Campaign>;
  metadata: {
    confidence: number;
    reasoning: string;
    dataSourcesUsed: string[];
  };
}

export interface Campaign {
  audience: unknown;
  channels: string[];
  messages: Message[];
}

export interface Message {
    id: string;
    role: 'user' | 'assistant';
    content: string;
    streamingData?: StreamingPayload[];
}
