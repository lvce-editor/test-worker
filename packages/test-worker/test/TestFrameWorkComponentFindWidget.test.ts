import { expect, test } from '@jest/globals'
import { RendererWorker } from '@lvce-editor/rpc-registry'
import * as FindWidget from '../src/parts/TestFrameWorkComponentFindWidget/TestFrameWorkComponentFindWidget.ts'

test('focusNext', async () => {
  using mockRpc = RendererWorker.registerMockRpc({
    'FindWidget.focusNext'() {
      return undefined
    },
  })

  await FindWidget.focusNext()

  expect(mockRpc.invocations).toStrictEqual([['FindWidget.focusNext']])
})

test('setValue', async () => {
  using mockRpc = RendererWorker.registerMockRpc({
    'FindWidget.handleInput'() {
      return undefined
    },
  })

  await FindWidget.setValue('hello')

  expect(mockRpc.invocations).toStrictEqual([['FindWidget.handleInput', 'hello', 2]])
})

test('focusPrevious', async () => {
  using mockRpc = RendererWorker.registerMockRpc({
    'FindWidget.focusPrevious'() {
      return undefined
    },
  })

  await FindWidget.focusPrevious()

  expect(mockRpc.invocations).toStrictEqual([['FindWidget.focusPrevious']])
})

test('close', async () => {
  using mockRpc = RendererWorker.registerMockRpc({
    'FindWidget.close'() {
      return undefined
    },
  })

  await FindWidget.close()

  expect(mockRpc.invocations).toStrictEqual([['FindWidget.close']])
})

test('setReplaceValue', async () => {
  using mockRpc = RendererWorker.registerMockRpc({
    'FindWidget.handleReplaceInput'() {
      return undefined
    },
  })

  await FindWidget.setReplaceValue('replace text')

  expect(mockRpc.invocations).toStrictEqual([['FindWidget.handleReplaceInput', 'replace text', 2]])
})

test('toggleReplace', async () => {
  using mockRpc = RendererWorker.registerMockRpc({
    'FindWidget.toggleReplace'() {
      return undefined
    },
  })

  await FindWidget.toggleReplace()

  expect(mockRpc.invocations).toStrictEqual([['FindWidget.toggleReplace']])
})

test('toggleMatchCase', async () => {
  using mockRpc = RendererWorker.registerMockRpc({
    'FindWidget.toggleMatchCase'() {
      return undefined
    },
  })

  await FindWidget.toggleMatchCase()

  expect(mockRpc.invocations).toStrictEqual([['FindWidget.toggleMatchCase']])
})

test('toggleMatchWholeWord', async () => {
  using mockRpc = RendererWorker.registerMockRpc({
    'FindWidget.toggleMatchWholeWord'() {
      return undefined
    },
  })

  await FindWidget.toggleMatchWholeWord()

  expect(mockRpc.invocations).toStrictEqual([['FindWidget.toggleMatchWholeWord']])
})

test('togglePreserveCase', async () => {
  using mockRpc = RendererWorker.registerMockRpc({
    'FindWidget.togglePreserveCase'() {
      return undefined
    },
  })

  await FindWidget.togglePreserveCase()

  expect(mockRpc.invocations).toStrictEqual([['FindWidget.togglePreserveCase']])
})

test('toggleUseRegularExpression', async () => {
  using mockRpc = RendererWorker.registerMockRpc({
    'FindWidget.toggleUseRegularExpression'() {
      return undefined
    },
  })

  await FindWidget.toggleUseRegularExpression()

  expect(mockRpc.invocations).toStrictEqual([['FindWidget.toggleUseRegularExpression']])
})

test('replace', async () => {
  using mockRpc = RendererWorker.registerMockRpc({
    'FindWidget.replace'() {
      return undefined
    },
  })

  await FindWidget.replace()

  expect(mockRpc.invocations).toStrictEqual([['FindWidget.replace']])
})

test('replaceAll', async () => {
  using mockRpc = RendererWorker.registerMockRpc({
    'FindWidget.replaceAll'() {
      return undefined
    },
  })

  await FindWidget.replaceAll()

  expect(mockRpc.invocations).toStrictEqual([['FindWidget.replaceAll']])
})

test('focusElement', async () => {
  using mockRpc = RendererWorker.registerMockRpc({
    'FindWidget.focusElement'() {
      return undefined
    },
  })

  await FindWidget.focusElement(1)

  expect(mockRpc.invocations).toStrictEqual([['FindWidget.focusElement', 1]])
})

test('focusNextElement', async () => {
  using mockRpc = RendererWorker.registerMockRpc({
    'FindWidget.focusNextElement'() {
      return undefined
    },
  })

  await FindWidget.focusNextElement()

  expect(mockRpc.invocations).toStrictEqual([['FindWidget.focusNextElement']])
})

test('focusPreviousElement', async () => {
  using mockRpc = RendererWorker.registerMockRpc({
    'FindWidget.focusPreviousElement'() {
      return undefined
    },
  })

  await FindWidget.focusPreviousElement()

  expect(mockRpc.invocations).toStrictEqual([['FindWidget.focusPreviousElement']])
})
