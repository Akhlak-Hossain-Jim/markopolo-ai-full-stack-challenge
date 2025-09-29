
import { cn } from "@/lib/utils";

interface LoadingIndicatorProps {
  className?: string;
}

export function LoadingIndicator({ className }: LoadingIndicatorProps) {
  return (
    <div className={cn("flex items-center space-x-2", className)}>
      <div className="flex space-x-1">
        <div className="w-2 h-2 bg-[hsl(var(--primary))] rounded-full animate-bounce [animation-delay:-0.3s]"></div>
        <div className="w-2 h-2 bg-[hsl(var(--primary))] rounded-full animate-bounce [animation-delay:-0.15s]"></div>
        <div className="w-2 h-2 bg-[hsl(var(--primary))] rounded-full animate-bounce"></div>
      </div>
      <span className="text-sm text-[hsl(var(--muted-foreground))] ">Streaming...</span>
    </div>
  );
}
