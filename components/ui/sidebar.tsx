import { cn } from '@/lib/utils'

interface SidebarProps {
  isOpen: boolean
  children: React.ReactNode
  className?: string
}

export function Sidebar({ isOpen, children, className }: SidebarProps) {
  return (
    <div
      className={cn(
        'fixed inset-y-0 z-50 h-screen overflow-hidden border-r border-[hsl(var(--border))] bg-[hsl(var(--background))] transition-all duration-300 md:relative',
        isOpen ? 'left-0 w-80 p-6' : 'left-[-20rem] w-0 p-0',
        className,
      )}
    >
      <div className="h-full space-y-8 overflow-y-auto">{children}</div>
    </div>
  )
}
