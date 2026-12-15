// ABOUTME: Counts nested dialogs so a parent modal pauses its focus trap while a child is open.
// ABOUTME: The count is shared across the page. Register on open and release on close.
import { useEffect, useState, useSyncExternalStore } from 'react'

const stack: number[] = []
let nextId = 0
let nestedDialogCount = 0
const listeners = new Set<() => void>()

function subscribe(listener: () => void) {
  listeners.add(listener)
  return () => listeners.delete(listener)
}

function getSnapshot() {
  return nestedDialogCount
}

function notify() {
  listeners.forEach((listener) => listener())
}

function pushDialog() {
  const id = ++nextId
  stack.push(id)
  nestedDialogCount = stack.length
  notify()
  return id
}

function removeDialog(id: number) {
  const index = stack.indexOf(id)
  if (index >= 0) stack.splice(index, 1)
  nestedDialogCount = stack.length
  notify()
}

function topDialogId() {
  return stack[stack.length - 1] ?? 0
}

/** Register a nested dialog (one opened over a flow modal) so parent modals pause focus trap. */
export function registerNestedDialog() {
  const id = pushDialog()
  return () => removeDialog(id)
}

/** Registers while active. True when this dialog is the topmost one. */
export function useRegisterNestedDialog(active: boolean) {
  const topId = useSyncExternalStore(subscribe, topDialogId, () => 0)
  const [ownId, setOwnId] = useState(0)

  useEffect(() => {
    if (!active) return
    const id = pushDialog()
    setOwnId(id)
    return () => {
      removeDialog(id)
      setOwnId(0)
    }
  }, [active])

  return ownId !== 0 && ownId === topId
}

export function useNestedDialogCount() {
  return useSyncExternalStore(subscribe, getSnapshot, getSnapshot)
}
