// Switches light and dark. The product owns the theme and where it is stored.

import { MoonIcon, SunIcon } from '@heroicons/react/24/outline'
import { IconButton } from '../IconButton'
import styles from './ThemeToggle.module.css'

export interface ThemeToggleProps {
  theme: 'light' | 'dark'
  onToggle: () => void
}

export function ThemeToggle({ theme, onToggle }: ThemeToggleProps) {
  const isDark = theme === 'dark'

  return (
    <IconButton
      variant="secondary"
      size="sm"
      icon={
        <span className={styles.glyph}>
          {isDark ? <SunIcon strokeWidth={1.5} /> : <MoonIcon strokeWidth={1.5} />}
        </span>
      }
      aria-label={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
      onClick={onToggle}
    />
  )
}
