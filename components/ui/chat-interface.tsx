
'use client'

import { useChat } from "@/hooks/use-chat";
import { MessageList } from "./message-list";
import { MessageInput } from "./message-input";
import { Message } from "@/lib/types";

const initialMessages: Message[] = [
  {
    id: '1',
    role: 'assistant',
    content: 'Hello! How can I help you with your marketing campaign today?',
  },
];

export function ChatInterface() {
  const { messages, isLoading, sendMessage } = useChat(initialMessages);

  return (
    <div className="flex flex-col h-full">
      <MessageList messages={messages} isLoading={isLoading} />
      <MessageInput onSend={sendMessage} isLoading={isLoading} />
    </div>
  );
}
