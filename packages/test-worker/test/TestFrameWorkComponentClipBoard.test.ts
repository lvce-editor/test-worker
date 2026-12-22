import { afterEach, expect, jest, test } from '@jest/globals'
import { RendererWorker } from '@lvce-editor/rpc-registry'
import * as MemoryClipBoardState from '../src/parts/MemoryClipBoardState/MemoryClipBoardState.ts'
import * as ClipBoard from '../src/parts/TestFrameWorkComponentClipBoard/TestFrameworkComponentClipBoard.ts'

const helloNumberRegex = /Hello\D+\d+/
const emailRegex = /test@example\.com/

afterEach(() => {
  MemoryClipBoardState.setEnabled(false)
})

test('readNativeFiles', async () => {
  using mockRpc = RendererWorker.registerMockRpc({
    'ClipBoard.disableMemoryClipBoard'() {
      return undefined
    },
    'ClipBoard.enableMemoryClipBoard'() {
      return undefined
    },
    'ClipBoard.readNativeFiles'() {
      return undefined
    },
    'ClipBoard.writeNativeFiles'() {
      return undefined
    },
  })
  await ClipBoard.readNativeFiles()
  expect(mockRpc.invocations).toStrictEqual([['ClipBoard.readNativeFiles']])
})

test('writeNativeFiles', async () => {
  using mockRpc = RendererWorker.registerMockRpc({
    'ClipBoard.disableMemoryClipBoard'() {
      return undefined
    },
    'ClipBoard.enableMemoryClipBoard'() {
      return undefined
    },
    'ClipBoard.readNativeFiles'() {
      return undefined
    },
    'ClipBoard.writeNativeFiles'() {
      return undefined
    },
  })
  const uris = ['file:///a', 'file:///b']
  await ClipBoard.writeNativeFiles(uris)
  expect(mockRpc.invocations).toStrictEqual([['ClipBoard.writeNativeFiles', uris]])
})

test('enableMemoryClipBoard', async () => {
  using mockRpc = RendererWorker.registerMockRpc({
    'ClipBoard.disableMemoryClipBoard'() {
      return undefined
    },
    'ClipBoard.enableMemoryClipBoard'() {
      return undefined
    },
    'ClipBoard.readNativeFiles'() {
      return undefined
    },
    'ClipBoard.writeNativeFiles'() {
      return undefined
    },
  })
  await ClipBoard.enableMemoryClipBoard()
  expect(mockRpc.invocations).toStrictEqual([['ClipBoard.enableMemoryClipBoard']])
  expect(MemoryClipBoardState.isEnabled()).toBe(true)
})

test('disableMemoryClipBoard', async () => {
  using mockRpc = RendererWorker.registerMockRpc({
    'ClipBoard.disableMemoryClipBoard'() {
      return undefined
    },
    'ClipBoard.enableMemoryClipBoard'() {
      return undefined
    },
    'ClipBoard.readNativeFiles'() {
      return undefined
    },
    'ClipBoard.writeNativeFiles'() {
      return undefined
    },
  })
  MemoryClipBoardState.setEnabled(true)
  await ClipBoard.disableMemoryClipBoard()
  expect(mockRpc.invocations).toStrictEqual([['ClipBoard.disableMemoryClipBoard']])
  expect(MemoryClipBoardState.isEnabled()).toBe(false)
})

test.each([
  { actual: 'hello', description: 'correct', expected: 'hello' },
  { actual: 'Hello World 123', description: 'regex success', expected: helloNumberRegex },
  { actual: '', description: 'empty string', expected: '' },
  { actual: 'Hello\nWorld\t!', description: 'special characters', expected: 'Hello\nWorld\t!' },
  { actual: 'test@example.com', description: 'regex with special characters', expected: emailRegex },
])('shouldHaveText - $description', async ({ actual, expected }) => {
  using mockRpc = RendererWorker.registerMockRpc({
    'ClipBoard.readMemoryText'() {
      return actual
    },
  })
  await ClipBoard.shouldHaveText(expected)
  expect(mockRpc.invocations).toStrictEqual([['ClipBoard.readMemoryText']])
})

test('shouldHaveText - wrong', async () => {
  using mockRpc = RendererWorker.registerMockRpc({
    'ClipBoard.readMemoryText'() {
      return 'world'
    },
  })
  await expect(ClipBoard.shouldHaveText('hello')).rejects.toThrow('expected clipboard to have text "hello" but was "world"')
  expect(mockRpc.invocations).toStrictEqual([['ClipBoard.readMemoryText']])
})

test('shouldHaveImage - correct', async () => {
  const expectedUri = 'file:///expected.png'
  const image = new Blob([new Uint8Array([1, 2, 3])], { type: 'image/png' })
  using mockRpc = RendererWorker.registerMockRpc({
    'ClipBoard.readMemoryImage'() {
      return image
    },
    'FileSystem.getBlob'() {
      return image
    },
  })

  await ClipBoard.shouldHaveImage(expectedUri)

  expect(mockRpc.invocations).toStrictEqual([['ClipBoard.readMemoryImage'], ['FileSystem.getBlob', expectedUri]])
})

test('shouldHaveImage - no image', async () => {
  const expectedUri = 'file:///expected.png'
  using mockRpc = RendererWorker.registerMockRpc({
    'ClipBoard.readMemoryImage'() {
      return undefined
    },
  })

  jest.useFakeTimers()
  try {
    const getResult = async (): Promise<unknown> => {
      try {
        await ClipBoard.shouldHaveImage(expectedUri)
        return undefined
      } catch (error) {
        return error
      }
    }
    const resultPromise = getResult()
    await jest.runAllTimersAsync()
    const result = await resultPromise
    expect(result).toBeInstanceOf(Error)
    expect((result as Error).message).toBe(`expected clipboard to have image "${expectedUri}" but it had no image`)
  } finally {
    jest.useRealTimers()
  }
  expect(mockRpc.invocations).toHaveLength(100)
  expect(mockRpc.invocations).toStrictEqual(Array.from({ length: 100 }, () => ['ClipBoard.readMemoryImage']))
})

test('shouldHaveImage - waits for image', async () => {
  const expectedUri = 'file:///expected.png'
  const image = new Blob([new Uint8Array([1, 2, 3])], { type: 'image/png' })
  let reads = 0
  using mockRpc = RendererWorker.registerMockRpc({
    'ClipBoard.readMemoryImage'() {
      reads++
      return reads === 1 ? undefined : image
    },
    'FileSystem.getBlob'() {
      return image
    },
  })

  jest.useFakeTimers()
  try {
    const assertion = ClipBoard.shouldHaveImage(expectedUri)
    await jest.runAllTimersAsync()
    await assertion
  } finally {
    jest.useRealTimers()
  }

  expect(mockRpc.invocations).toStrictEqual([['ClipBoard.readMemoryImage'], ['ClipBoard.readMemoryImage'], ['FileSystem.getBlob', expectedUri]])
})

test('shouldHaveImage - expected image cannot be read', async () => {
  const expectedUri = 'file:///expected.png'
  const image = new Blob([new Uint8Array([1, 2, 3])], { type: 'image/png' })
  using mockRpc = RendererWorker.registerMockRpc({
    'ClipBoard.readMemoryImage'() {
      return image
    },
    'FileSystem.getBlob'() {
      return undefined
    },
  })

  await expect(ClipBoard.shouldHaveImage(expectedUri)).rejects.toThrow(`expected image "${expectedUri}" could not be read`)
  expect(mockRpc.invocations).toStrictEqual([['ClipBoard.readMemoryImage'], ['FileSystem.getBlob', expectedUri]])
})

test('shouldHaveImage - different contents', async () => {
  const expectedUri = 'file:///expected.png'
  using mockRpc = RendererWorker.registerMockRpc({
    'ClipBoard.readMemoryImage'() {
      return new Blob([new Uint8Array([1, 4, 3])], { type: 'image/png' })
    },
    'FileSystem.getBlob'() {
      return new Blob([new Uint8Array([1, 2, 3])], { type: 'image/png' })
    },
  })

  await expect(ClipBoard.shouldHaveImage(expectedUri)).rejects.toThrow(
    `expected clipboard image to match "${expectedUri}" but contents differed at byte 1 (expected 3 bytes, got 3)`,
  )
  expect(mockRpc.invocations).toStrictEqual([['ClipBoard.readMemoryImage'], ['FileSystem.getBlob', expectedUri]])
})

test('shouldHaveImage - different sizes', async () => {
  const expectedUri = 'file:///expected.png'
  using mockRpc = RendererWorker.registerMockRpc({
    'ClipBoard.readMemoryImage'() {
      return new Blob([new Uint8Array([1, 2])], { type: 'image/png' })
    },
    'FileSystem.getBlob'() {
      return new Blob([new Uint8Array([1, 2, 3])], { type: 'image/png' })
    },
  })

  await expect(ClipBoard.shouldHaveImage(expectedUri)).rejects.toThrow(
    `expected clipboard image to match "${expectedUri}" but contents differed at byte 2 (expected 3 bytes, got 2)`,
  )
  expect(mockRpc.invocations).toStrictEqual([['ClipBoard.readMemoryImage'], ['FileSystem.getBlob', expectedUri]])
})

test('shouldHaveText - regex error', async () => {
  using mockRpc = RendererWorker.registerMockRpc({
    'ClipBoard.readMemoryText'() {
      return 'Hello World'
    },
  })
  await expect(ClipBoard.shouldHaveText(helloNumberRegex)).rejects.toThrow('expected clipboard to have text "/Hello\\D+\\d+/" but was "Hello World"')
  expect(mockRpc.invocations).toStrictEqual([['ClipBoard.readMemoryText']])
})

test('writeText', async () => {
  using mockRpc = RendererWorker.registerMockRpc({
    'ClipBoard.writeText'(text: string) {
      return undefined
    },
  })
  const text = 'test content'
  await ClipBoard.writeText(text)
  expect(mockRpc.invocations).toStrictEqual([['ClipBoard.writeText', text]])
})
