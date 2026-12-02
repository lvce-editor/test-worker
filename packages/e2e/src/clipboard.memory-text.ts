import type { Test } from '@lvce-editor/test-with-playwright'

export const name = 'clipboard.memory-text'

export const test: Test = async ({ ClipBoard }) => {
  await ClipBoard.enableMemoryClipBoard()
  try {
    await ClipBoard.writeText('first line\nsecond line')
    await ClipBoard.shouldHaveText('first line\nsecond line')

    await ClipBoard.writeText('replacement text')
    await ClipBoard.shouldHaveText(/^replacement /)
  } finally {
    await ClipBoard.disableMemoryClipBoard()
  }
}
