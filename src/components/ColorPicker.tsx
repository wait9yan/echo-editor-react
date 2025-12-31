import { useState } from 'react'
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import { COLORS_LIST } from '@/constants'
import { useLocale } from '@/locales'

interface ColorPickerProps {
  value?: string
  onChange?: (color: string | undefined) => void
  disabled?: boolean
  children: React.ReactNode
}

export function ColorPicker({ value, onChange, disabled, children }: ColorPickerProps) {
  const [open, setOpen] = useState(false)
  const { t } = useLocale()

  const handleColorSelect = (color: string | undefined) => {
    onChange?.(color)
    setOpen(false)
  }

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild disabled={disabled}>
        {children}
      </PopoverTrigger>
      <PopoverContent className="w-64 p-2" align="start">
        <div className="flex flex-col gap-2">
          <Button
            variant="ghost"
            size="sm"
            className="justify-start"
            onClick={() => handleColorSelect(undefined)}
          >
            {t('editor.nofill')}
          </Button>
          <div className="grid grid-cols-10 gap-1">
            {COLORS_LIST.map((color) => (
              <button
                key={color}
                className={cn(
                  'w-5 h-5 rounded-sm border border-border cursor-pointer hover:scale-110 transition-transform',
                  value === color && 'ring-2 ring-primary ring-offset-1'
                )}
                style={{ backgroundColor: color }}
                onClick={() => handleColorSelect(color)}
              />
            ))}
          </div>
        </div>
      </PopoverContent>
    </Popover>
  )
}

