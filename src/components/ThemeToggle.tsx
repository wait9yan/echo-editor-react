import { useTheme } from '@/hooks/useTheme'
import { Button } from '@/components/ui/button'
import { Icon } from '@/components/icons'

export function ThemeToggle() {
  const { isDark, toggleDark } = useTheme()

  return (
    <Button
      variant="ghost"
      size="icon"
      onClick={toggleDark}
      className="w-8 h-8"
    >
      <Icon name={isDark ? 'Sun' : 'Moon'} size={16} />
      <span className="sr-only">Toggle theme</span>
    </Button>
  )
}


