// The whole value in mono groups of four that wrap. An address or a secret.

import { groupAddress } from '../../utils/address'
import styles from './AddressGroups.module.css'

export interface AddressGroupsProps {
  value: string
  className?: string
}

export function AddressGroups({ value, className }: AddressGroupsProps) {
  const cls = [styles.root, className].filter(Boolean).join(' ')
  return (
    <div className={cls}>
      {groupAddress(value).map((group, index) => (
        <span key={index} className={styles.group}>
          {group}
        </span>
      ))}
    </div>
  )
}
