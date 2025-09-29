
'use client'

import { useState, useRef, useEffect } from 'react';
import Textarea from 'react-textarea-autosize';
import { Send } from 'lucide-react';
import { cn } from '@/lib/utils';

interface MessageInputProps {
  onSend: (message: string) => void;
  isLoading: boolean;
}

export function MessageInput({ onSend, isLoading }: MessageInputProps) {
  const [input, setInput] = useState('');
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const handleSend = () => {
    if (input.trim() && !isLoading) {
      onSend(input.trim());
      setInput('');
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  useEffect(() => {
    if (!isLoading) {
      textareaRef.current?.focus();
    }
  }, [isLoading]);

  return (
    <div className="bg-[hsl(var(--background))] border-t border-[hsl(var(--border))] p-4">
      <div className="flex items-end space-x-3">
        <Textarea
          ref={textareaRef}
          value={input}
          onChange={e => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
          minRows={2}
          maxRows={5}
          placeholder="Describe your marketing campaign goal..."
          className="flex-1 px-4 py-3 border border-[hsl(var(--input))] rounded-lg resize-none focus:outline-none focus:ring-2 focus:ring-[hsl(var(--ring))] focus:border-transparent max-h-32"
          disabled={isLoading}
        />
        <button
          onClick={handleSend}
          disabled={isLoading || !input.trim()}
          className={cn(
            "p-3 bg-[hsl(var(--primary))] text-[hsl(var(--primary-foreground))] rounded-lg hover:bg-[hsl(var(--primary)/90%)] disabled:opacity-50 disabled:cursor-not-allowed transition-colors h-12 w-12 flex items-center justify-center"
          )}
        >
          <Send className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
}
