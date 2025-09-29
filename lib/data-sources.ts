
import { DataSource } from "./types";

export const dataSources: DataSource[] = [
    {
      id: "google-ads",
      name: "Google Ads Tag",
      icon: "📊",
      description: "Campaign performance, keyword data, audience insights",
      connection_indicator: "bg-[hsl(var(--primary)/10%)] border-[hsl(var(--primary)/20%)]",
      lastSync: "2023-10-26T10:00:00Z"
    },
    {
      id: "shopify",
      name: "Shopify Store",
      icon: "🛍️",
      description: "Customer behavior, purchase history, product preferences",
      connection_indicator: "bg-[hsl(var(--primary)/10%)] border-[hsl(var(--primary)/20%)]",
      lastSync: "2023-10-26T09:30:00Z"
    },
    {
      id: "facebook-pixel",
      name: "Facebook Pixel",
      icon: "👍",
      description: "Website interactions, conversion tracking, user journeys",
      connection_indicator: "bg-[hsl(var(--primary)/10%)] border-[hsl(var(--primary)/20%)]",
      lastSync: "2023-10-26T11:15:00Z"
    }
  ];
