import { expect, test } from '@jest/globals'
import { RendererWorker } from '@lvce-editor/rpc-registry'
import * as About from '../src/parts/TestFrameWorkComponentAbout/TestFrameWorkComponentAbout.ts'

test('show', async () => {
  using mockRpc = RendererWorker.registerMockRpc({
    'About.showAbout'() {
      return undefined
    },
  })

  await About.show()
  expect(mockRpc.invocations).toStrictEqual([['About.showAbout']])
})

test('handleClickOk', async () => {
  using mockRpc = RendererWorker.registerMockRpc({
    'About.handleClickOk'() {
      return undefined
    },
  })

  await About.handleClickOk()
  expect(mockRpc.invocations).toStrictEqual([['About.handleClickOk']])
})

test('handleClickClose', async () => {
  using mockRpc = RendererWorker.registerMockRpc({
    'About.handleClickClose'() {
      return undefined
    },
  })

  await About.handleClickClose()
  expect(mockRpc.invocations).toStrictEqual([['About.handleClickClose']])
})

test('handleClickCopy', async () => {
  using mockRpc = RendererWorker.registerMockRpc({
    'About.handleClickCopy'() {
      return undefined
    },
  })

  await About.handleClickCopy()
  expect(mockRpc.invocations).toStrictEqual([['About.handleClickCopy']])
})

test('focusNext', async () => {
  using mockRpc = RendererWorker.registerMockRpc({
    'About.focusNext'() {
      return undefined
    },
  })

  await About.focusNext()
  expect(mockRpc.invocations).toStrictEqual([['About.focusNext']])
})

test('focusPrevious', async () => {
  using mockRpc = RendererWorker.registerMockRpc({
    'About.focusPrevious'() {
      return undefined
    },
  })

  await About.focusPrevious()
  expect(mockRpc.invocations).toStrictEqual([['About.focusPrevious']])
})
