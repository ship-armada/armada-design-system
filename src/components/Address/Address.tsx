// A shortened address in mono. The full value sits in the title.

import { shortAddress } from '../../utils/address'
import { Text } from '../Text'

export interface AddressProps {
  address: string
  className?: string
}

export function Address({ address, className }: AddressProps) {
  const short = shortAddress(address)
  return (
    <Text as="span" variant="mono-sm" className={className} title={short === address ? undefined : address}>
      {short}
    </Text>
  )
}
