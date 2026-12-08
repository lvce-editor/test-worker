import * as DirectViewWorker from '../DirectViewWorker/DirectViewWorker.ts'

interface RepeatOptions {
  readonly times?: number
}

// Invokes a no-argument command sequentially `times` times (default 1).
// Calls are awaited one at a time because menu navigation depends on order.
const repeat = async (options: RepeatOptions | undefined, invoke: () => Promise<void>): Promise<void> => {
  const times = options?.times ?? 1
  for (let i = 0; i < times; i++) {
    await invoke()
  }
}

export const closeMenu = async (): Promise<void> => {
  await DirectViewWorker.invoke('TitleBar', 'TitleBar.closeMenu')
}

export const focus = async (): Promise<void> => {
  await DirectViewWorker.invoke('TitleBar', 'TitleBar.focus')
}

export const focusFirst = async (): Promise<void> => {
  await DirectViewWorker.invoke('TitleBar', 'TitleBar.focusFirst')
}

export const setTitleTemplate = async (template: string): Promise<void> => {
  await DirectViewWorker.invoke('TitleBar', 'TitleBar.setTitleTemplate', template)
}

export const setWidth = async (width: number): Promise<void> => {
  await DirectViewWorker.invoke('TitleBar', 'TitleBar.setWidth', width)
}

export const handleWorkspaceChange = async (uri: string): Promise<void> => {
  await DirectViewWorker.invoke('TitleBar', 'TitleBar.handleWorkspaceChange', uri)
}

export const focusIndex = async (index: number): Promise<void> => {
  await DirectViewWorker.invoke('TitleBar', 'TitleBar.focusIndex', index)
}

export const focusLast = async (): Promise<void> => {
  await DirectViewWorker.invoke('TitleBar', 'TitleBar.focusLast')
}

export const focusNext = async (options?: RepeatOptions): Promise<void> => {
  await repeat(options, () => DirectViewWorker.invoke('TitleBar', 'TitleBar.focusNext'))
}

export const focusPrevious = async (options?: RepeatOptions): Promise<void> => {
  await repeat(options, () => DirectViewWorker.invoke('TitleBar', 'TitleBar.focusPrevious'))
}

export const handleKeyArrowDown = async (options?: RepeatOptions): Promise<void> => {
  await repeat(options, () => DirectViewWorker.invoke('TitleBar', 'TitleBar.handleKeyArrowDown'))
}

export const handleKeyArrowLeft = async (options?: RepeatOptions): Promise<void> => {
  await repeat(options, () => DirectViewWorker.invoke('TitleBar', 'TitleBar.handleKeyArrowLeft'))
}

export const handleKeyArrowRight = async (options?: RepeatOptions): Promise<void> => {
  await repeat(options, () => DirectViewWorker.invoke('TitleBar', 'TitleBar.handleKeyArrowRight'))
}

export const handleKeyArrowUp = async (options?: RepeatOptions): Promise<void> => {
  await repeat(options, () => DirectViewWorker.invoke('TitleBar', 'TitleBar.handleKeyArrowUp'))
}

export const handleKeyEnd = async (options?: RepeatOptions): Promise<void> => {
  await repeat(options, () => DirectViewWorker.invoke('TitleBar', 'TitleBar.handleKeyEnd'))
}

export const handleKeyHome = async (options?: RepeatOptions): Promise<void> => {
  await repeat(options, () => DirectViewWorker.invoke('TitleBar', 'TitleBar.handleKeyHome'))
}

export const handleKeySpace = async (options?: RepeatOptions): Promise<void> => {
  await repeat(options, () => DirectViewWorker.invoke('TitleBar', 'TitleBar.handleKeySpace'))
}

export const handleKeyEscape = async (options?: RepeatOptions): Promise<void> => {
  await repeat(options, () => DirectViewWorker.invoke('TitleBar', 'TitleBar.handleKeyEscape'))
}

export const toggleIndex = async (index: number): Promise<void> => {
  await DirectViewWorker.invoke('TitleBar', 'TitleBar.toggleIndex', index)
}

export const toggleMenu = async (): Promise<void> => {
  await DirectViewWorker.invoke('TitleBar', 'TitleBar.toggleMenu')
}

export const handleContextMenu = async (button: number, x: number, y: number): Promise<void> => {
  await DirectViewWorker.invoke('TitleBar', 'TitleBar.handleContextMenu', button, x, y)
}

export const hideCommandCenter = async (): Promise<void> => {
  await DirectViewWorker.invoke('TitleBar', 'TitleBar.hideCommandCenter')
}

export const showCommandCenter = async (): Promise<void> => {
  await DirectViewWorker.invoke('TitleBar', 'TitleBar.showCommandCenter')
}

export const handleCommandCenterClick = async (): Promise<void> => {
  await DirectViewWorker.invoke('TitleBar', 'TitleBar.handleCommandCenterClick')
}

export const handleCommandCenterKeyDown = async (key: string): Promise<void> => {
  await DirectViewWorker.invoke('TitleBar', 'TitleBar.handleCommandCenterKeyDown', key)
}

export const handleClick = async (button: number, index: number): Promise<void> => {
  await DirectViewWorker.invoke('TitleBar', 'TitleBar.handleClick', button, index)
}

export const handleMenuClick = async (level: number, index: number): Promise<void> => {
  await DirectViewWorker.invoke('TitleBar', 'TitleBar.handleMenuClick', level, index)
}

export const handleMouseOver = async (index: number): Promise<void> => {
  await DirectViewWorker.invoke('TitleBar', 'TitleBar.handleMouseOver', index)
}

export const handlePointerOut = async (clientX: number, clientY: number): Promise<void> => {
  await DirectViewWorker.invoke('TitleBar', 'TitleBar.handlePointerOut', clientX, clientY)
}

export const handleKeyEnter = async (options?: RepeatOptions): Promise<void> => {
  await repeat(options, () => DirectViewWorker.invoke('TitleBar', 'TitleBar.handleKeyEnter'))
}
