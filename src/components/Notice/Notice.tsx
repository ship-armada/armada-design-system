// A message on the page inside a flow. One message, at most one action.
// It sits on a featured surface: opaque in light, frost in dark. Tone shows only in the icon.

import type { ReactNode } from 'react'
import {
  ExclamationCircleIcon,
  ExclamationTriangleIcon,
  InformationCircleIcon,
} from '@heroicons/react/24/outline'
import { Surface } from '../Surface'
import { Text } from '../Text'
import styles from './Notice.module.css'

export type NoticeTone = 'info' | 'warning' | 'error'

const ICONS = {
  info: InformationCircleIcon,
  warning: ExclamationTriangleIcon,
  error: ExclamationCircleIcon,
} as const

export interface NoticeProps {
  tone: NoticeTone
  title?: string
  body: ReactNode
  action?: ReactNode
  className?: string
}

export function Notice({ tone, title, body, action, className }: NoticeProps) {
  const Icon = ICONS[tone]
  const alert = tone === 'error'
  const cls = [styles.notice, className].filter(Boolean).join(' ')
  return (
    <Surface
      level="featured"
      className={cls}
      role={alert ? 'alert' : 'status'}
      {...(alert ? {} : { 'aria-live': 'polite' as const })}
    >
      <span className={[styles.icon, styles[tone]].join(' ')} aria-hidden>
        <Icon strokeWidth={1.75} />
      </span>
      <span className={styles.copy}>
        {title ? (
          <Text as="span" variant="ui-body-sm" className={styles.title}>
            {title}
          </Text>
        ) : null}
        <Text as="span" variant="ui-body-sm" tone={title ? 'secondary' : 'primary'}>
          {body}
        </Text>
      </span>
      {action ? <span className={styles.action}>{action}</span> : null}
    </Surface>
  )
}
