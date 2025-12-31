import type { ReactNode } from 'react'
import { Toggle } from '@/components/ui/toggle'
import { Tooltip, TooltipContent, TooltipTrigger, TooltipProvider } from '@/components/ui/tooltip'
import { Icon, type IconName } from '@/components/icons'
import { cn } from '@/lib/utils'
import { getShortcutKey } from '@/utils/platform'

interface ActionButtonProps {
  icon?: IconName
  title?: string
  tooltip?: string
  disabled?: boolean
  shortcutKeys?: string[]
  customClass?: string
  loading?: boolean
  color?: string
  action?: (value?: unknown) => void
  isActive?: () => boolean
  className?: string
  children?: ReactNode
}

export function ActionButton({
  icon,
  title,
  tooltip,
  disabled = false,
  shortcutKeys,
  customClass = '',
  loading = false,
  action,
  isActive,
  className,
  children,
}: ActionButtonProps) {
  return (
    <TooltipProvider>
      <Tooltip delayDuration={0}>
        <TooltipTrigger asChild>
          <Toggle
            size="sm"
            className={cn('h-8', title ? 'w-auto' : 'w-8', customClass, className)}
            pressed={isActive?.() || false}
            disabled={disabled}
            onPointerDown={(e) => {
              e.preventDefault()
              action?.()
            }}
          >
            {loading ? (
              <Icon name="LoaderCircle" className="animate-spin" />
            ) : children ? (
              children
            ) : (
              <div className="flex gap-1 items-center">
                {icon && <Icon name={icon} />}
              </div>
            )}
            {title && <span className="ml-1 font-normal">{title}</span>}
          </Toggle>
        </TooltipTrigger>
        {tooltip && (
          <TooltipContent>
            <div className="max-w-24 text-center flex flex-col items-center">
              <span>{tooltip}</span>
              {shortcutKeys && shortcutKeys.length > 0 && (
                <div className="flex gap-1">
                  {shortcutKeys.map((key, index) => (
                    <span key={index}>{getShortcutKey(key)}</span>
                  ))}
                </div>
              )}
            </div>
          </TooltipContent>
        )}
      </Tooltip>
    </TooltipProvider>
  )
}


