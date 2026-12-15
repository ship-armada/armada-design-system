// ABOUTME: The flow dialog: overlay, modal chrome, and a centred content column.
// ABOUTME: The screen passes the title and the step names.
import type { ReactNode } from 'react'
import { FlowModalOverlay } from '../FlowModalOverlay'
import { ModalShell, ModalStepSwitch, type ModalShellChrome } from '../ModalShell'
import styles from './FlowShell.module.css'

export interface FlowShellProps {
  open: boolean
  onClose: () => void
  /** Names the flow. The dialog name, the step label, and the simple-chrome title. */
  title: string
  steps: string[]
  /** 1-based active step. */
  currentStep: number
  status?: 'default' | 'confirmed' | 'error'
  /** Hide the step bar. */
  hideSteps?: boolean
  /** Play the close. The caller keeps the shell open until the exit finishes. */
  exiting?: boolean
  /**
   * Current step id. A change plays the content exit, then mounts the next step.
   * Omit when the shell does not change steps.
   */
  stepKey?: string
  /** `simple` is back, the title or headerCenter, and close. */
  chrome?: ModalShellChrome
  /** Replaces the simple-chrome title. */
  headerCenter?: ReactNode
  /** Back control for simple chrome. */
  onBack?: () => void
  /** Let the step column fill the shell so a keypad can sit at the bottom. */
  fill?: boolean
  children: ReactNode
}

export function FlowShell({
  open,
  onClose,
  title,
  steps,
  currentStep,
  status = 'default',
  hideSteps = false,
  exiting = false,
  stepKey,
  chrome = 'default',
  headerCenter,
  onBack,
  fill = false,
  children,
}: FlowShellProps) {
  if (!open && !exiting) return null

  const columnClassName = [styles.stepColumn, fill && styles.stepColumnFill].filter(Boolean).join(' ')

  return (
    <FlowModalOverlay label={title} exiting={exiting} onClose={onClose}>
      <ModalShell
        title={title}
        steps={steps}
        currentStep={currentStep}
        status={status}
        hideSteps={hideSteps}
        exiting={exiting}
        chrome={chrome}
        headerCenter={headerCenter}
        onBack={onBack}
        onClose={onClose}
      >
        {stepKey !== undefined ? (
          <ModalStepSwitch stepKey={stepKey} skipExit={exiting}>
            <div className={columnClassName}>{children}</div>
          </ModalStepSwitch>
        ) : (
          <div className={columnClassName}>{children}</div>
        )}
      </ModalShell>
    </FlowModalOverlay>
  )
}
