
import { MarketingChannel } from "./types";

export const marketingChannels: MarketingChannel[] = [
    {
      id: "email",
      name: "Email",
      icon: "✉️",
      description: "Rich content, newsletters, promotional offers",
      enabled_style: "bg-[hsl(var(--primary)/10%)] border-[hsl(var(--primary)/20%)]"
    },
    {
      id: "sms",
      name: "SMS",
      icon: "💬",
      description: "Instant notifications, time-sensitive alerts",
      enabled_style: "bg-[hsl(var(--primary)/10%)] border-[hsl(var(--primary)/20%)]"
    },
    {
      id: "push",
      name: "Push Notifications",
      icon: "🔔",
      description: "Mobile app engagement, real-time updates",
      enabled_style: "bg-[hsl(var(--primary)/10%)] border-[hsl(var(--primary)/20%)]"
    },
    {
      id: "whatsapp",
      name: "WhatsApp",
      icon: "📱",
      description: "Conversational marketing, customer support",
      enabled_style: "bg-[hsl(var(--primary)/10%)] border-[hsl(var(--primary)/20%)]"
    }
  ];
