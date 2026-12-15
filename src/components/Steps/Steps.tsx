// ABOUTME: Progress indicator for a multi-step flow: the current name, the count, and a segmented bar.
// ABOUTME: The name comes from the label, or from the current step. Capitals are a type style.
import styles from './Steps.module.css'

export interface StepsProps {
  steps: string[]
  currentStep: number
  status?: 'default' | 'error' | 'confirmed'
  /** Shown in place of the current step name. The screen passes the final name when the flow is confirmed. */
  label?: string
  hideStepCount?: boolean
}

export function Steps({
  steps,
  currentStep,
  status = 'default',
  label,
  hideStepCount = false,
}: StepsProps) {
  const stepName = label ?? steps[currentStep - 1] ?? ''
  const stepCount =
    status === 'confirmed'
      ? `Step ${steps.length} of ${steps.length}`
      : `Step ${currentStep} of ${steps.length}`

  return (
    <div className={styles.container}>
      <div className={styles.headerRow}>
        <span className={styles.stepName}>{stepName}</span>
        {hideStepCount ? null : <span className={styles.stepCount}>{stepCount}</span>}
      </div>
      <div className={styles.progressBar}>
        {steps.map((_, index) => {
          const isActive = index < currentStep
          const className = [
            styles.segment,
            status === 'confirmed' && styles.confirmed,
            status === 'error' && isActive && styles.error,
            status === 'default' && isActive && styles.active,
          ]
            .filter(Boolean)
            .join(' ')

          return <div key={index} className={className} />
        })}
      </div>
    </div>
  )
}
