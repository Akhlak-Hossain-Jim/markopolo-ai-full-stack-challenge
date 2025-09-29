'use client'

import { useState } from 'react'
import { dataSources } from '@/lib/data-sources'
import { cn } from '@/lib/utils'
import { CheckCircle, XCircle } from 'lucide-react'
import { formatDistanceToNowStrict } from 'date-fns'

export function DataSourceConnector() {
  const [connectedSources, setConnectedSources] = useState<string[]>([
    'google-ads',
    'shopify',
  ])

  const toggleSource = (id: string) => {
    setConnectedSources((prev) =>
      prev.includes(id)
        ? prev.filter((sourceId) => sourceId !== id)
        : [...prev, id],
    )
  }

  return (
    <div>
      <h3 className="text-lg font-semibold text-[hsl(var(--foreground))]">
        Data Sources
      </h3>
      <div className="mt-4 space-y-3">
        {dataSources.map((source) => {
          const isConnected = connectedSources.includes(source.id)
          return (
            <div
              key={source.id}
              onClick={() => toggleSource(source.id)}
              className={cn(
                'cursor-pointer rounded-lg border p-3 transition-all hover:shadow-md',
                isConnected
                  ? source.connection_indicator
                  : 'bg-[hsl(var(--background))]',
              )}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className="text-xl">{source.icon}</div>
                  <div>
                    <p className="font-semibold">{source.name}</p>
                  </div>
                </div>
                {isConnected ? (
                  <CheckCircle className="h-5 w-5 text-[hsl(var(--primary))]" />
                ) : (
                  <XCircle className="h-5 w-5 text-[hsl(var(--muted-foreground))]" />
                )}
              </div>
              <p className="mt-1 text-sm text-[hsl(var(--muted-foreground))]">
                {source.description}
              </p>
              {source.lastSync && (
                <p className="mt-1 text-xs text-[hsl(var(--muted-foreground))]">
                  Last sync: {formatDistanceToNowStrict(new Date(source.lastSync), { addSuffix: true })}
                </p>
              )}
            </div>
          )
        })}
      </div>
    </div>
  )
}
