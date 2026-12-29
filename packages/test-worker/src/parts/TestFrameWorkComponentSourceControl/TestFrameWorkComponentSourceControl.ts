import { InputSource } from '@lvce-editor/constants'
import * as DirectViewWorker from '../DirectViewWorker/DirectViewWorker.ts'
import * as SideBar from '../TestFrameWorkComponentSideBar/TestFrameWorkComponentSideBar.ts'

export const selectIndex = async (index: number): Promise<void> => {
  await DirectViewWorker.invoke('SourceControl', 'Source Control.selectIndex', index)
}

export const acceptInput = async (): Promise<void> => {
  await DirectViewWorker.invoke('SourceControl', 'Source Control.acceptInput')
}

export const handleInput = async (text: string): Promise<void> => {
  await DirectViewWorker.invoke('SourceControl', 'Source Control.handleInput', text, InputSource.Script)
}

export const handleClickSourceControlButtons = async (index: number, name: string): Promise<void> => {
  await DirectViewWorker.invoke('SourceControl', 'Source Control.handleClickSourceControlButtons', index, name)
}

export interface ClickItemOptions {
  readonly button: string
  readonly index: number
}

export const clickItem = async ({ button, index }: ClickItemOptions): Promise<void> => {
  await handleClickSourceControlButtons(index, button)
}

export const handleContextMenu = async (button: number, x: number, y: number): Promise<void> => {
  await DirectViewWorker.invoke('SourceControl', 'Source Control.handleContextMenu', button, x, y)
}

export const revealInExplorer = async (uri: string): Promise<void> => {
  await DirectViewWorker.invoke('SourceControl', 'Source Control.revealInExplorer', uri)
}

export interface ShowOptions {
  readonly waitUntilReady?: boolean
}

export const show = async ({ waitUntilReady = false }: ShowOptions = {}): Promise<void> => {
  await SideBar.open('Source Control')
  if (waitUntilReady) {
    await DirectViewWorker.invoke('SourceControl', 'Source Control.waitUntilReady')
  }
}
