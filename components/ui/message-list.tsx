
import { Message } from "@/lib/types";
import { cn } from "@/lib/utils";
import { StreamingOutput } from "./streaming-output";
import { useRef, useEffect } from "react";

interface MessageListProps {
  messages: Message[];
  isLoading: boolean;
}

export function MessageList({ messages, isLoading }: MessageListProps) {
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (messagesEndRef.current) {
      messagesEndRef.current.scrollTop = messagesEndRef.current.scrollHeight;
    }
  }, [messages.length]);

  return (
    <div ref={messagesEndRef} className="flex-1 overflow-y-auto p-4 space-y-6 scrollbar-thumb-[hsl(var(--primary))] scrollbar-thumb-rounded scrollbar-track-[hsl(var(--secondary))] scrollbar-w-2 scrolling-touch">
      {messages.map(message => (
        <div key={message.id} className={cn("flex", message.role === 'user' ? 'justify-end' : 'justify-start')}>
          <div className="flex flex-col items-start">
            <div
              className={cn(
                "px-4 py-3 rounded-lg animate-fadeIn",
                message.role === 'user'
                  ? "bg-[hsl(var(--primary))] text-[hsl(var(--primary-foreground))] max-w-3xl"
                  : "bg-[hsl(var(--card))] border border-[hsl(var(--border))] shadow-sm max-w-4xl"
              )}
            >
              {message.content}
            </div>
            {message.role === 'assistant' && message.streamingData && (
              <StreamingOutput streamingData={message.streamingData} isLoading={false} />
            )}
          </div>
        </div>
      ))}
      {isLoading && messages.length > 0 && messages[messages.length - 1].role === 'user' && (
        <div className="flex justify-start">
            <div className="flex flex-col items-start">
                <div className="px-4 py-3 rounded-lg bg-[hsl(var(--background))] border border-[hsl(var(--border))] shadow-sm max-w-4xl">
                    <StreamingOutput streamingData={[]} isLoading={true} />
                </div>
            </div>
        </div>
      )}
    </div>
  );
}
