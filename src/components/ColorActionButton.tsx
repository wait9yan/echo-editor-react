import { useState } from 'react'
import { ActionButton } from './ActionButton'
import { ColorPicker } from './ColorPicker'
import { Button } from '@/components/ui/button'
import { Icon } from '@/components/icons'

interface ColorActionButtonProps {
  tooltip?: string
  disabled?: boolean
  action?: (color?: string) => void
  type?: 'color' | 'highlight'
}

export function ColorActionButton({
  tooltip,
  disabled = false,
  action,
  type = 'color',
}: ColorActionButtonProps) {
  const [selectedColor, setSelectedColor] = useState<string | undefined>(
    type === 'color' ? '#DF2A3F' : '#FFEC3D'
  )

  const handleChange = (color: string | undefined) => {
    setSelectedColor(color)
    action?.(color)
  }

  const toggleColor = () => {
    action?.(selectedColor)
  }

  return (
    <div className="flex items-center h-8 hover:bg-muted rounded-md">
      <ActionButton tooltip={tooltip} disabled={disabled} action={toggleColor}>
        {type === 'color' ? (
          <span className="text-sm flex justify-center items-center">
            <svg width="18px" height="18px" viewBox="0 0 240 240" xmlns="http://www.w3.org/2000/svg">
              <g stroke="none" strokeWidth="1" fill="none" fillRule="evenodd">
                <g transform="translate(0, 0.5)">
                  <g transform="translate(39, 17.35)">
                    <path
                      d="M11,201.146447 L167,201.146447 C173.075132,201.146447 178,206.071314 178,212.146447 C178,218.221579 173.075132,223.146447 167,223.146447 L11,223.146447 C4.92486775,223.146447 7.43989126e-16,218.221579 0,212.146447 C-7.43989126e-16,206.071314 4.92486775,201.146447 11,201.146447 Z"
                      fill={selectedColor || '#DF2A3F'}
                      fillRule="evenodd"
                    />
                    <path
                      d="M72.34,16.83 C75.8,7.51 86.16,2.76 95.48,6.21 C100.28,7.99 104.1,11.74 105.97,16.5 L106.11,16.87 L159.39,161.69 C161.29,166.88 158.64,172.62 153.45,174.53 C148.36,176.41 142.72,173.87 140.72,168.86 L140.61,168.6 L89.21,28.86 L37.38,168.62 C35.49,173.71 29.9,176.35 24.79,174.62 L24.52,174.52 C19.43,172.63 16.8,167.04 18.53,161.94 L18.62,161.67 L72.34,16.83 Z"
                      fill="currentColor"
                      fillRule="nonzero"
                    />
                    <path
                      d="M121,103.146447 C126.522847,103.146447 131,107.623599 131,113.146447 C131,118.575687 126.673329,122.994378 121.279905,123.142605 L121,123.146447 L55,123.146447 C49.4771525,123.146447 45,118.669294 45,113.146447 C45,107.717207 49.3266708,103.298515 54.7200952,103.150288 L55,103.146447 L121,103.146447 Z"
                      fill="currentColor"
                      fillRule="nonzero"
                    />
                  </g>
                </g>
              </g>
            </svg>
          </span>
        ) : (
          <span className="flex justify-center items-center">
            <Icon name="Highlight" />
            <span
              className="absolute bottom-0.5 left-1/2 -translate-x-1/2 w-3 h-1 rounded-sm"
              style={{ backgroundColor: selectedColor || '#FFEC3D' }}
            />
          </span>
        )}
      </ActionButton>
      <ColorPicker value={selectedColor} onChange={handleChange} disabled={disabled}>
        <Button
          variant="ghost"
          size="icon"
          className="h-8 w-3 rounded-l-none hover:bg-muted-foreground/20"
          disabled={disabled}
        >
          <Icon name="ChevronDown" className="w-3 h-3 text-zinc-500" />
        </Button>
      </ColorPicker>
    </div>
  )
}

