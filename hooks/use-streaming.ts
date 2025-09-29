import { useState, useCallback } from 'react'
import { StreamingPayload } from '@/lib/types'

export function useStreaming() {
  const [streamingData, setStreamingData] = useState<StreamingPayload[]>([])
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<Error | null>(null)

  const startStreaming = useCallback(() => {
    setStreamingData([])
    setIsLoading(true)
    setError(null)

    const eventSource = new EventSource('/api/stream')

    eventSource.onmessage = (event) => {
      const data = JSON.parse(event.data)
      setStreamingData((prev) => [...prev, data])
    }

    eventSource.onerror = (err) => {
      console.error("EventSource failed:", err);
      setError(new Error("Streaming connection failed."));
      setIsLoading(false);
      eventSource.close();
    };

    eventSource.onopen = () => {
    }

    
    const handleStreamEnd = () => {
      setIsLoading(false)
      eventSource.close()
    }

    
    let timeout: NodeJS.Timeout
    eventSource.addEventListener('message', () => {
      clearTimeout(timeout)
      timeout = setTimeout(handleStreamEnd, 2000)
    })

    return () => {
      eventSource.close()
      clearTimeout(timeout)
    }
  }, [])

  return { streamingData, isLoading, error, startStreaming }
}
