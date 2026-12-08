import * as DirectViewWorker from '../DirectViewWorker/DirectViewWorker.ts'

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

export const focusNext = async (): Promise<void> => {
  await DirectViewWorker.invoke('TitleBar', 'TitleBar.focusNext')
}

export const focusPrevious = async (): Promise<void> => {
  await DirectViewWorker.invoke('TitleBar', 'TitleBar.focusPrevious')
}

export const handleKeyArrowDown = async (): Promise<void> => {
  await DirectViewWorker.invoke('TitleBar', 'TitleBar.handleKeyArrowDown')
}

export const handleKeyArrowLeft = async (): Promise<void> => {
  await DirectViewWorker.invoke('TitleBar', 'TitleBar.handleKeyArrowLeft')
}

export const handleKeyArrowRight = async (): Promise<void> => {
  await DirectViewWorker.invoke('TitleBar', 'TitleBar.handleKeyArrowRight')
}

export const handleKeyArrowUp = async (): Promise<void> => {
  await DirectViewWorker.invoke('TitleBar', 'TitleBar.handleKeyArrowUp')
}

export const handleKeyEnd = async (): Promise<void> => {
  await DirectViewWorker.invoke('TitleBar', 'TitleBar.handleKeyEnd')
}

export const handleKeyHome = async (): Promise<void> => {
  await DirectViewWorker.invoke('TitleBar', 'TitleBar.handleKeyHome')
}

export const handleKeySpace = async (): Promise<void> => {
  await DirectViewWorker.invoke('TitleBar', 'TitleBar.handleKeySpace')
}

export const handleKeyEscape = async (): Promise<void> => {
  await DirectViewWorker.invoke('TitleBar', 'TitleBar.handleKeyEscape')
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

export const handleKeyEnter = async (): Promise<void> => {
  await DirectViewWorker.invoke('TitleBar', 'TitleBar.handleKeyEnter')
}
