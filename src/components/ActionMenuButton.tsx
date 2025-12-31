import { useState } from 'react'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuSeparator,
} from '@/components/ui/dropdown-menu'
import { Button } from '@/components/ui/button'
import { Tooltip, TooltipContent, TooltipTrigger, TooltipProvider } from '@/components/ui/tooltip'
import { Icon, type IconName } from '@/components/icons'
import { cn } from '@/lib/utils'

export interface MenuItem {
  title: string
  isActive: () => boolean
  action: () => void
  disabled?: boolean
  divider?: boolean
  icon?: IconName
}

interface ActionMenuButtonProps {
  icon?: IconName
  tooltip?: string
  disabled?: boolean
  items: MenuItem[]
  maxHeight?: number
  customClass?: string
}

export function ActionMenuButton({
  icon,
  tooltip,
  disabled = false,
  items,
  maxHeight = 280,
  customClass,
}: ActionMenuButtonProps) {
  const [open, setOpen] = useState(false)

  const activeItem = items.find((item) => item.isActive())

  return (
    <TooltipProvider>
      <Tooltip delayDuration={0}>
        <DropdownMenu open={open} onOpenChange={setOpen}>
          <TooltipTrigger asChild>
            <DropdownMenuTrigger asChild>
              <Button
                variant="ghost"
                size="sm"
                className={cn('h-8 gap-1 px-2', customClass)}
                disabled={disabled}
              >
                {icon && <Icon name={icon} />}
                <span className="text-sm truncate max-w-20">
                  {activeItem?.title || items[0]?.title}
                </span>
                <Icon name="ChevronDown" className="w-3 h-3" />
              </Button>
            </DropdownMenuTrigger>
          </TooltipTrigger>
          <DropdownMenuContent
            className="min-w-32"
            style={{ maxHeight }}
            align="start"
          >
            {items.map((item, index) => (
              <div key={index}>
                <DropdownMenuItem
                  className={cn(
                    'cursor-pointer',
                    item.isActive() && 'bg-accent'
                  )}
                  disabled={item.disabled}
                  onClick={() => {
                    item.action()
                    setOpen(false)
                  }}
                >
                  {item.icon && <Icon name={item.icon} className="mr-2" />}
                  <span>{item.title}</span>
                </DropdownMenuItem>
                {item.divider && <DropdownMenuSeparator />}
              </div>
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

