// Notices stacked error, then warning, then info, a group apart.

import { Children, isValidElement, type ReactNode } from 'react'
import { Notice, type NoticeTone } from './Notice'
import styles from './NoticeStack.module.css'

const ORDER: Record<NoticeTone, number> = { error: 0, warning: 1, info: 2 }

export interface NoticeStackProps {
  children?: ReactNode
  className?: string
}

export function NoticeStack({ children, className }: NoticeStackProps) {
  const ordered = Children.toArray(children).sort((a, b) => toneRank(a) - toneRank(b))
  return <div className={[styles.stack, className].filter(Boolean).join(' ')}>{ordered}</div>
}

function toneRank(child: ReactNode): number {
  if (!isValidElement(child) || child.type !== Notice) return ORDER.info + 1
  const tone = (child.props as { tone?: NoticeTone }).tone
  return tone != null ? ORDER[tone] : ORDER.info + 1
}
