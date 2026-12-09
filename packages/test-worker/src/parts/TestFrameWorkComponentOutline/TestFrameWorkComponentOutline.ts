import * as DirectViewWorker from '../DirectViewWorker/DirectViewWorker.ts'

const invoke = async (commandId: string, ...args: readonly unknown[]): Promise<void> => {
  await DirectViewWorker.invoke('Outline', `Outline.${commandId}`, ...args)
}

export const collapseAll = async (): Promise<void> => {
  await invoke('collapseAll')
}

export const expandAll = async (): Promise<void> => {
  await invoke('expandAll')
}

export const focusChildOrExpand = async (): Promise<void> => {
  await invoke('focusChildOrExpand')
}

export const focusFirst = async (): Promise<void> => {
  await invoke('focusFirst')
}

export const focusLast = async (): Promise<void> => {
  await invoke('focusLast')
}

export const focusNext = async (): Promise<void> => {
  await invoke('focusNext')
}

export const focusParentOrCollapse = async (): Promise<void> => {
  await invoke('focusParentOrCollapse')
}

export const focusPrevious = async (): Promise<void> => {
  await invoke('focusPrevious')
}

export const handleBlur = async (): Promise<void> => {
  await invoke('handleBlur')
}

export const handleClickItem = async (index: number): Promise<void> => {
  await invoke('handleClickItem', index)
}

export const handleClickToggle = async (index: number): Promise<void> => {
  await invoke('handleClickToggle', index)
}

export const handleFocus = async (): Promise<void> => {
  await invoke('handleFocus')
}

export const handleWheel = async (deltaMode: number, deltaY: number): Promise<void> => {
  await invoke('handleWheel', deltaMode, deltaY)
}

export const refresh = async (): Promise<void> => {
  await invoke('refresh')
}

export const selectFocused = async (): Promise<void> => {
  await invoke('selectFocused')
}

export const toggleFocused = async (): Promise<void> => {
  await invoke('toggleFocused')
}
