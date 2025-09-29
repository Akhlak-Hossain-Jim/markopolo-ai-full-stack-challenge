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
      console.log('EventSource connection opened.')
    }

    // The stream from the server will close itself, which will trigger the `onerror` event.
    // We can consider this the end of the stream.
    const handleStreamEnd = () => {
      setIsLoading(false)
      eventSource.close()
    }

    // A bit of a hack: if we don't receive a message for a few seconds after the last one,
    // assume the stream is over.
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
