import { useState, useCallback, useEffect } from 'react'
import { Message } from '@/lib/types'
import { useStreaming } from './use-streaming'

export function useChat(initialMessages: Message[] = []) {
  const [messages, setMessages] = useState<Message[]>(initialMessages)
  const {
    streamingData,
    isLoading: isStreaming,
    error,
    startStreaming,
  } = useStreaming()

  const sendMessage = useCallback(
    async (content: string) => {
      // Add user message to the list
      const userMessage: Message = {
        id: Date.now().toString(),
        role: 'user',
        content,
      }
      setMessages((prev) => [...prev, userMessage])

      // Add a placeholder for the assistant's response
      const assistantMessageId = (Date.now() + 1).toString()
      const assistantPlaceholder: Message = {
        id: assistantMessageId,
        role: 'assistant',
        content: '',
        streamingData: [],
      }
      setMessages((prev) => [...prev, assistantPlaceholder])

      try {
        // Call the chat API
        const response = await fetch('/api/chat', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ message: content }),
        })

        if (!response.ok) {
          throw new Error('Failed to send message')
        }

        // Start streaming the assistant's response
        startStreaming()
      } catch (err) {
        console.error(err)
        // Handle error state, maybe update the assistant message with an error
      }
    },
    [startStreaming],
  )

  // Update the assistant message with streaming data
  useEffect(() => {
    if (isStreaming || streamingData.length > 0) {
      setMessages((prev) => {
        const lastMessage = prev[prev.length - 1]
        if (lastMessage && lastMessage.role === 'assistant') {
          const updatedMessage = {
            ...lastMessage,
            streamingData: streamingData,
            content: 'Thinking...',
          }
          return [...prev.slice(0, -1), updatedMessage]
        }
        return prev
      })
    }

    if (streamingData.length > 0 && !isStreaming) {
      setMessages((prev) => {
        const lastMessage = prev[prev.length - 1]
        if (lastMessage && lastMessage.role === 'assistant') {
          const finalEventType =
            streamingData[streamingData.length - 1].eventType
          const content = `Campaign generation finished with status: ${finalEventType}`
          const updatedMessage = { ...lastMessage, content }
          return [...prev.slice(0, -1), updatedMessage]
        }
        return prev
      })
    }
  }, [streamingData, isStreaming])

  return { messages, isLoading: isStreaming, error, sendMessage }
}
