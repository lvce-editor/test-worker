import type { Test } from '@lvce-editor/test-with-playwright'

export const name = 'extension-detail.copy-extension-id'

export const test: Test = async ({ ClipBoard, ExtensionDetail }) => {
  await ClipBoard.enableMemoryClipBoard()
  await ExtensionDetail.open('builtin.theme-atom-one-dark')

  await ExtensionDetail.copyExtensionId()

  await ClipBoard.shouldHaveText('builtin.theme-atom-one-dark')
}
