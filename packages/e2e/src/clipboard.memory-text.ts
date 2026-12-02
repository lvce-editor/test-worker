import type { Test } from '@lvce-editor/test-with-playwright'

const REPLACEMENT_PREFIX = /^replacement /

export const name = 'clipboard.memory-text'

export const test: Test = async ({ ClipBoard }) => {
  await ClipBoard.enableMemoryClipBoard()
  await ClipBoard.writeText('first line\nsecond line')
  await ClipBoard.shouldHaveText('first line\nsecond line')

  await ClipBoard.writeText('replacement text')
  await ClipBoard.shouldHaveText(REPLACEMENT_PREFIX)
}
