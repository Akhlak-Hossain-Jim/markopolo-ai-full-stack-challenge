
'use client'

import { useState } from 'react';
import { marketingChannels } from "@/lib/channels";
import { cn } from "@/lib/utils";
import { ToggleLeft, ToggleRight } from 'lucide-react';

export function ChannelSelector() {
  const [enabledChannels, setEnabledChannels] = useState<string[]>(['email', 'sms']);

  const toggleChannel = (id: string) => {
    setEnabledChannels(prev => 
      prev.includes(id) ? prev.filter(channelId => channelId !== id) : [...prev, id]
    );
  };

  return (
    <div>
      <h3 className="text-lg font-semibold text-[hsl(var(--foreground))]">Marketing Channels</h3>
      <div className="mt-4 space-y-3">
        {marketingChannels.map(channel => {
          const isEnabled = enabledChannels.includes(channel.id);
          return (
            <div
              key={channel.id}
              onClick={() => toggleChannel(channel.id)}
              className={cn(
                "border rounded-lg p-3 transition-all cursor-pointer hover:shadow-md",
                isEnabled ? channel.enabled_style : "bg-[hsl(var(--background))]"
              )}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className="text-xl">{channel.icon}</div>
                  <div>
                    <p className="font-semibold">{channel.name}</p>
                  </div>
                </div>
                {isEnabled ? (
                  <ToggleRight className="h-6 w-6 text-[hsl(var(--primary))]" />
                ) : (
                  <ToggleLeft className="h-6 w-6 text-[hsl(var(--muted-foreground))]" />
                )}
              </div>
              <p className="text-sm text-[hsl(var(--muted-foreground))] mt-1">{channel.description}</p>
            </div>
          );
        })}
      </div>
    </div>
  );
}
