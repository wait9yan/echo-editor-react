import { useState } from 'react'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { Toggle } from '@/components/ui/toggle'
import { Tooltip, TooltipContent, TooltipTrigger, TooltipProvider } from '@/components/ui/tooltip'
import { Icon, type IconName } from '@/components/icons'
import { cn } from '@/lib/utils'
import { getShortcutKey } from '@/utils'

export interface DropdownItem {
  title: string
  icon?: IconName
  isActive: () => boolean
  action: () => void
  disabled?: boolean
  shortcutKeys?: string[]
}

interface ActionDropdownButtonProps {
  icon?: IconName
  tooltip?: string
  disabled?: boolean
  items: DropdownItem[]
}

export function ActionDropdownButton({
  icon,
  tooltip,
  disabled = false,
  items,
}: ActionDropdownButtonProps) {
  const [open, setOpen] = useState(false)

  const isActive = items.some((item) => item.isActive())

  return (
    <TooltipProvider>
      <Tooltip delayDuration={0}>
        <DropdownMenu open={open} onOpenChange={setOpen}>
          <TooltipTrigger asChild>
            <DropdownMenuTrigger asChild>
              <Toggle
                size="sm"
                className="h-8 w-8 data-[state=on]:bg-accent"
                pressed={isActive}
                disabled={disabled}
              >
                {icon && <Icon name={icon} />}
              </Toggle>
            </DropdownMenuTrigger>
          </TooltipTrigger>
          <DropdownMenuContent align="start">
            {items.map((item, index) => (
              <DropdownMenuItem
                key={index}
                className={cn('cursor-pointer gap-2', item.isActive() && 'bg-accent')}
                disabled={item.disabled}
                onClick={() => {
                  item.action()
                  setOpen(false)
                }}
              >
                {item.icon && <Icon name={item.icon} />}
                <span className="flex-1">{item.title}</span>
                {item.shortcutKeys && (
                  <span className="text-xs text-muted-foreground">
                    {item.shortcutKeys.map((k) => getShortcutKey(k)).join(' ')}
                  </span>
                )}
              </DropdownMenuItem>
            ))}
          </DropdownMenuContent>
        </DropdownMenu>
        {tooltip && (
          <TooltipContent>
            <span>{tooltip}</span>
          </TooltipContent>
        )}
      </Tooltip>
    </TooltipProvider>
  )
}

