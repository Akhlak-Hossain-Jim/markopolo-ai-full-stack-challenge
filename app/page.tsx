'use client'

import { useState } from 'react'
import { Sidebar } from '@/components/ui/sidebar'
import { ChatInterface } from '@/components/ui/chat-interface'
import { DataSourceConnector } from '@/components/ui/data-source-connector'
import { ChannelSelector } from '@/components/ui/channel-selector'
import { Menu } from 'lucide-react'

export default function Home() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(true)

  return (
    <main className="flex h-screen w-full">
      <Sidebar isOpen={isSidebarOpen}>
        <DataSourceConnector />
        <ChannelSelector />
      </Sidebar>
      {isSidebarOpen && (
        <div
          className="bg-opacity-10 fixed inset-0 z-40 bg-black/45 md:hidden"
          onClick={() => setIsSidebarOpen(false)}
        ></div>
      )}
      <div className="flex flex-1 flex-col">
        <header className="flex h-16 items-center justify-between border-b border-[hsl(var(--border))] bg-[hsl(var(--background))] px-6 py-4">
          <h1 className="text-xl font-bold text-[hsl(var(--foreground))]">
            Perplexity Marketing
          </h1>
          <button
            onClick={() => setIsSidebarOpen(!isSidebarOpen)}
            className="relative z-50 rounded-lg p-2 transition-colors hover:bg-[hsl(var(--muted))]"
          >
            <Menu className="h-6 w-6 text-[hsl(var(--foreground))]" />
          </button>
        </header>
        <div className="flex flex-1 flex-col overflow-hidden bg-[hsl(var(--muted))]">
          <ChatInterface />
        </div>
      </div>
    </main>
  )
}
