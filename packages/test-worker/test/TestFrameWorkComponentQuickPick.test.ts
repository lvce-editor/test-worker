import { test, expect, jest } from '@jest/globals'
import { RendererWorker } from '@lvce-editor/rpc-registry'
import * as Callback from '../src/parts/Callback/Callback.ts'
import * as QuickPick from '../src/parts/TestFrameWorkComponentQuickPick/TestFrameWorkComponentQuickPick.ts'

test('open', async () => {
  using mockRpc = RendererWorker.registerMockRpc({
    'Viewlet.openWidget'() {
      return undefined
    },
  })

  await QuickPick.open()
  expect(mockRpc.invocations).toStrictEqual([['Viewlet.openWidget', 'QuickPick', 'everything']])
})

test('showRecent', async () => {
  using mockRpc = RendererWorker.registerMockRpc({
    'QuickPick.showRecent'() {
      return undefined
    },
  })

  await QuickPick.showRecent()
  expect(mockRpc.invocations).toStrictEqual([['QuickPick.showRecent']])
})

test('handleInput', async () => {
  using mockRpc = RendererWorker.registerMockRpc({
    'QuickPick.handleInput'() {
      return undefined
    },
  })

  await QuickPick.handleInput('test')
  expect(mockRpc.invocations).toStrictEqual([['QuickPick.handleInput', 'test', 0]])
})

test('handleClickAt', async () => {
  using mockRpc = RendererWorker.registerMockRpc({
    'QuickPick.handleClickAt'() {
      return undefined
    },
  })

  await QuickPick.handleClickAt(100, 200)
  expect(mockRpc.invocations).toStrictEqual([['QuickPick.handleClickAt', 100, 200]])
})

test('setValue', async () => {
  using mockRpc = RendererWorker.registerMockRpc({
    'QuickPick.setValue'() {
      return undefined
    },
  })

  await QuickPick.setValue('test')
  expect(mockRpc.invocations).toStrictEqual([['QuickPick.setValue', 'test']])
})

test('focusNext', async () => {
  using mockRpc = RendererWorker.registerMockRpc({
    'QuickPick.focusNext'() {
      return undefined
    },
  })

  await QuickPick.focusNext()
  expect(mockRpc.invocations).toStrictEqual([['QuickPick.focusNext']])
})

test('focusFirst', async () => {
  using mockRpc = RendererWorker.registerMockRpc({
    'QuickPick.focusFirst'() {
      return undefined
    },
  })

  await QuickPick.focusFirst()
  expect(mockRpc.invocations).toStrictEqual([['QuickPick.focusFirst']])
})

test('focusLast', async () => {
  using mockRpc = RendererWorker.registerMockRpc({
    'QuickPick.focusLast'() {
      return undefined
    },
  })

  await QuickPick.focusLast()
  expect(mockRpc.invocations).toStrictEqual([['QuickPick.focusLast']])
})

test('focusIndex', async () => {
  using mockRpc = RendererWorker.registerMockRpc({
    'QuickPick.focusIndex'() {
      return undefined
    },
  })

  await QuickPick.focusIndex(1)
  expect(mockRpc.invocations).toStrictEqual([['QuickPick.focusIndex', 1]])
})

test('focusPrevious', async () => {
  using mockRpc = RendererWorker.registerMockRpc({
    'QuickPick.focusPrevious'() {
      return undefined
    },
  })

  await QuickPick.focusPrevious()
  expect(mockRpc.invocations).toStrictEqual([['QuickPick.focusPrevious']])
})

test('selectItem', async () => {
  using mockRpc = RendererWorker.registerMockRpc({
    'QuickPick.selectItem'() {
      return undefined
    },
  })

  await QuickPick.selectItem('test')
  expect(mockRpc.invocations).toStrictEqual([['QuickPick.selectItem', 'test']])
})

test('selectItem - waitUntil none', async () => {
  using mockRpc = RendererWorker.registerMockRpc({
    'QuickPick.selectItem'() {
      return undefined
    },
  })

  await QuickPick.selectItem('test', { waitUntil: 'none' })
  expect(mockRpc.invocations).toStrictEqual([['QuickPick.selectItem', 'test']])
})

test('selectItem - waitUntil quickPick', async () => {
  const { promise, resolve } = Promise.withResolvers<void>()
  using mockRpc = RendererWorker.registerMockRpc({
    'QuickPick.selectItem'() {
      resolve()
      return new Promise(() => {})
    },
    'QuickPick.waitUntilVisible'() {
      return promise
    },
  })

  await QuickPick.selectItem('test', { waitUntil: 'quickPick' })
  expect(mockRpc.invocations).toStrictEqual([['QuickPick.waitUntilVisible'], ['QuickPick.selectItem', 'test']])
})

test('selectIndex', async () => {
  using mockRpc = RendererWorker.registerMockRpc({
    'QuickPick.selectIndex'() {
      return undefined
    },
  })

  await QuickPick.selectIndex(1)
  expect(mockRpc.invocations).toStrictEqual([['QuickPick.selectIndex', 1]])
})

test('selectCurrentIndex', async () => {
  using mockRpc = RendererWorker.registerMockRpc({
    'QuickPick.selectCurrentIndex'() {
      return undefined
    },
  })

  await QuickPick.selectCurrentIndex()
  expect(mockRpc.invocations).toStrictEqual([['QuickPick.selectCurrentIndex']])
})

test('executeCommand', async () => {
  using mockRpc = RendererWorker.registerMockRpc({
    'QuickPick.handleInput'() {
      return undefined
    },
    'QuickPick.selectItem'() {
      return undefined
    },
    'QuickPick.showCommands'() {
      return undefined
    },
  })

  await QuickPick.executeCommand('test')
  expect(mockRpc.invocations).toStrictEqual([['QuickPick.showCommands'], ['QuickPick.handleInput', 'test', 0], ['QuickPick.selectItem', 'test']])
})

test('selectItem2', async () => {
  const callbackId = 0.25
  const random = jest.spyOn(Math, 'random').mockReturnValue(callbackId)
  using mockRpc = RendererWorker.registerMockRpc({
    'QuickPick.selectItem'() {
      Callback.executeCallback(callbackId)
    },
    'Test.registerTestCommand'() {},
  })

  try {
    await QuickPick.selectItem2({ callbackCommand: 'testCommand', label: 'testLabel' })
  } finally {
    random.mockRestore()
  }

  expect(mockRpc.invocations).toStrictEqual([
    ['Test.registerTestCommand', 'testCommand'],
    ['QuickPick.selectItem', 'testLabel'],
  ])
})
