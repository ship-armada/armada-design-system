// ABOUTME: Modal chrome — header (logo and steps, or back and title), close control, and content slot.
// ABOUTME: The title is required. A centered slot can stand in for the visible title.
import { useRef, type ReactNode, type Ref } from 'react'
import { ArrowLeftIcon, XMarkIcon } from '@heroicons/react/24/outline'
import { ArmadaLogo } from '../ArmadaLogo'
import { IconButton } from '../IconButton'
import { Steps } from '../Steps'
import a11y from '../../styles/formA11y.module.css'
import { MODAL_EXIT_TIMING_VARS } from './modalExitMotion'
import styles from './ModalShell.module.css'

export const modalActionRowEnter = styles.actionRowEnter
export const modalStepBodyEnter = styles.stepBodyEnter

export type ModalShellChrome = 'default' | 'simple'
export type ModalShellSurface = 'default' | 'immersive'

export interface ModalShellProps {
  steps: string[]
  currentStep: number
  status?: 'default' | 'confirmed' | 'error'
  /** Names the flow. Shown as the step label, and as the simple-chrome title when there is no center slot. */
  title: string
  hideStepCount?: boolean
  hideSteps?: boolean
  /** `simple` is back, centered title, and close. No logo or steps. */
  chrome?: ModalShellChrome
  /** `immersive` is the full-screen Sunrise in light, and solid surface-bg in dark. */
  surface?: ModalShellSurface
  /** Replaces the visible title in `chrome="simple"` (for example Shield and Unshield tabs). */
  headerCenter?: ReactNode
  /** Back control for `chrome="simple"`. Shown when provided. */
  onBack?: () => void
  exiting?: boolean
  onClose: () => void
  closeButtonRef?: Ref<HTMLButtonElement>
  children: ReactNode
}

export function ModalShell({
  steps,
  currentStep,
  status = 'default',
  title,
  hideStepCount = false,
  hideSteps = false,
  chrome = 'default',
  surface = 'default',
  headerCenter,
  onBack,
  exiting = false,
  onClose,
  closeButtonRef,
  children,
}: ModalShellProps) {
  const fallbackCloseRef = useRef<HTMLButtonElement>(null)
  const resolvedCloseRef = closeButtonRef ?? fallbackCloseRef
  const isSimple = chrome === 'simple'
  const isImmersive = surface === 'immersive'
  const headerClassName = [
    styles.header,
    (hideSteps || isSimple) && styles.headerNoSteps,
    isSimple && styles.headerSimple,
    isImmersive && styles.headerImmersive,
    exiting && styles.headerExit,
  ]
    .filter(Boolean)
    .join(' ')

  const shellClassName = [
    styles.shell,
    isSimple && styles.shellSimple,
    isImmersive && styles.shellImmersive,
  ]
    .filter(Boolean)
    .join(' ')
  const contentClassName = [
    styles.content,
    isSimple && styles.contentSimple,
    isImmersive && styles.contentImmersive,
    exiting && styles.contentExit,
  ]
    .filter(Boolean)
    .join(' ')

  const close = (
    <IconButton
      ref={resolvedCloseRef}
      variant={isImmersive ? 'secondary' : 'ghost'}
      size="sm"
      className={isImmersive ? styles.close : undefined}
      icon={<XMarkIcon strokeWidth={1.5} aria-hidden />}
      aria-label="Close"
      onClick={onClose}
    />
  )

  return (
    <div className={shellClassName} style={exiting ? MODAL_EXIT_TIMING_VARS : undefined}>
      <header className={headerClassName}>
        {isSimple ? (
          <>
            {onBack ? (
              <button type="button" className={styles.back} onClick={onBack} aria-label="Back">
                <ArrowLeftIcon className={styles.backIcon} strokeWidth={1.5} aria-hidden />
              </button>
            ) : (
              <span className={styles.headerSideSlot} aria-hidden />
            )}
            {headerCenter ? (
              <div className={styles.headerCenter}>{headerCenter}</div>
            ) : (
              <h1 className={isImmersive ? a11y.srOnly : `${styles.headerTitle} armada-text-role-title`}>{title}</h1>
            )}
            {close}
          </>
        ) : (
          <>
            <div className={styles.logoSlot}>
              <ArmadaLogo variant="mark" tone="auto" className={styles.logo} />
            </div>
            {hideSteps ? null : (
              <div className={styles.stepsWrap}>
                <Steps
                  steps={steps}
                  currentStep={currentStep}
                  status={status}
                  label={status === 'confirmed' ? undefined : title}
                  hideStepCount={hideStepCount}
                />
              </div>
            )}
            {close}
          </>
        )}
      </header>
      <div className={contentClassName}>{children}</div>
    </div>
  )
}
