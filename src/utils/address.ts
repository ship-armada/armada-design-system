// Shorten an address or a transaction hash. A shielded address is the first 8 and last 4
// of the whole string. An EVM address is "0x" plus 4 plus 4. A hash is the first 6 and last 6.
// The gap is one "…" character. Validation stays in the app.

const ELLIPSIS = '…'

const SHIELDED_HEAD = 8
const SHIELDED_TAIL = 4
const EVM_HEAD = 4
const EVM_TAIL = 4
const HASH_HEAD = 6
const HASH_TAIL = 6

export interface AddressDisplayParts {
  prefix: string
  head: string
  tail: string
}

export function splitAddressForDisplay(address: string): AddressDisplayParts | null {
  const value = address.trim()
  if (value.startsWith('0zk')) {
    if (value.length <= SHIELDED_HEAD + SHIELDED_TAIL + 3) return null
    return { prefix: '', head: value.slice(0, SHIELDED_HEAD), tail: value.slice(-SHIELDED_TAIL) }
  }
  if (value.startsWith('0x')) {
    const body = value.slice(2)
    if (body.length <= EVM_HEAD + EVM_TAIL) return null
    return { prefix: '0x', head: body.slice(0, EVM_HEAD), tail: body.slice(-EVM_TAIL) }
  }
  return null
}

export function shortAddress(address: string): string {
  const parts = splitAddressForDisplay(address)
  return parts ? `${parts.prefix}${parts.head}${ELLIPSIS}${parts.tail}` : address
}

export function groupAddress(address: string, size = 4): string[] {
  const value = address.trim()
  const groups: string[] = []
  for (let i = 0; i < value.length; i += size) groups.push(value.slice(i, i + size))
  return groups
}

export function formatHash(hash: string): string {
  const value = hash.trim()
  if (value.length <= HASH_HEAD + HASH_TAIL + 3) return value
  return `${value.slice(0, HASH_HEAD)}${ELLIPSIS}${value.slice(-HASH_TAIL)}`
}
