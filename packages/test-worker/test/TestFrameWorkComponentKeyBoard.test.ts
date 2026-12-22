import { expect, test } from '@jest/globals'
import { RendererWorker } from '@lvce-editor/rpc-registry'
import * as KeyBoard from '../src/parts/TestFrameWorkComponentKeyBoard/TestFrameWorkComponentKeyBoard.ts'

// basic case

test('press: simple key', async () => {
  using mockRpc = RendererWorker.registerMockRpc({
    'TestFrameWork.performKeyBoardAction'() {
      return undefined
    },
  })
  await KeyBoard.press('a')
  expect(mockRpc.invocations).toStrictEqual([
    [
      'TestFrameWork.performKeyBoardAction',
      'press',
      {
        altKey: false,
        bubbles: true,
        cancelable: true,
        ctrlKey: false,
        key: 'a',
        shiftKey: false,
      },
    ],
  ])
})

// modifier parsing

test('press: with modifiers Control+Alt+Space', async () => {
  using mockRpc = RendererWorker.registerMockRpc({
    'TestFrameWork.performKeyBoardAction'() {
      return undefined
    },
  })
  await KeyBoard.press('Control+Alt+Space')
  expect(mockRpc.invocations).toStrictEqual([
    [
      'TestFrameWork.performKeyBoardAction',
      'press',
      {
        altKey: true,
        bubbles: true,
        cancelable: true,
        ctrlKey: true,
        key: ' ',
        shiftKey: false,
      },
    ],
  ])
})

test('press: with shift modifier', async () => {
  using mockRpc = RendererWorker.registerMockRpc({
    'TestFrameWork.performKeyBoardAction'() {
      return undefined
    },
  })
  await KeyBoard.press('Shift+Enter')
  expect(mockRpc.invocations).toStrictEqual([
    [
      'TestFrameWork.performKeyBoardAction',
      'press',
      {
        altKey: false,
        bubbles: true,
        cancelable: true,
        ctrlKey: false,
        key: 'Enter',
        shiftKey: true,
      },
    ],
  ])
})

// repeat presses

test('press: times sends the same press invocation sequentially', async () => {
  using mockRpc = RendererWorker.registerMockRpc({
    'TestFrameWork.performKeyBoardAction'() {
      return undefined
    },
  })
  await KeyBoard.press('ArrowDown', { times: 3 })
  expect(mockRpc.invocations).toStrictEqual([
    [
      'TestFrameWork.performKeyBoardAction',
      'press',
      {
        altKey: false,
        bubbles: true,
        cancelable: true,
        ctrlKey: false,
        key: 'ArrowDown',
        shiftKey: false,
      },
    ],
    [
      'TestFrameWork.performKeyBoardAction',
      'press',
      {
        altKey: false,
        bubbles: true,
        cancelable: true,
        ctrlKey: false,
        key: 'ArrowDown',
        shiftKey: false,
      },
    ],
    [
      'TestFrameWork.performKeyBoardAction',
      'press',
      {
        altKey: false,
        bubbles: true,
        cancelable: true,
        ctrlKey: false,
        key: 'ArrowDown',
        shiftKey: false,
      },
    ],
  ])
})

test('press: times with modifiers', async () => {
  using mockRpc = RendererWorker.registerMockRpc({
    'TestFrameWork.performKeyBoardAction'() {
      return undefined
    },
  })
  await KeyBoard.press('Shift+ArrowDown', { times: 2 })
  expect(mockRpc.invocations).toStrictEqual([
    [
      'TestFrameWork.performKeyBoardAction',
      'press',
      {
        altKey: false,
        bubbles: true,
        cancelable: true,
        ctrlKey: false,
        key: 'ArrowDown',
        shiftKey: true,
      },
    ],
    [
      'TestFrameWork.performKeyBoardAction',
      'press',
      {
        altKey: false,
        bubbles: true,
        cancelable: true,
        ctrlKey: false,
        key: 'ArrowDown',
        shiftKey: true,
      },
    ],
  ])
})

test('press: times defaults to a single press when options are omitted', async () => {
  using mockRpc = RendererWorker.registerMockRpc({
    'TestFrameWork.performKeyBoardAction'() {
      return undefined
    },
  })
  await KeyBoard.press('ArrowDown', {})
  expect(mockRpc.invocations).toHaveLength(1)
})

test('press: times must be a positive integer', async () => {
  using mockRpc = RendererWorker.registerMockRpc({
    'TestFrameWork.performKeyBoardAction'() {
      return undefined
    },
  })
  await expect(KeyBoard.press('ArrowDown', { times: 0 })).rejects.toThrow(RangeError)
  await expect(KeyBoard.press('ArrowDown', { times: -1 })).rejects.toThrow(RangeError)
  await expect(KeyBoard.press('ArrowDown', { times: 1.5 })).rejects.toThrow(RangeError)
  expect(mockRpc.invocations).toHaveLength(0)
})
