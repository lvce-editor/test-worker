import { expect, test } from '@jest/globals'
import { RendererWorker } from '@lvce-editor/rpc-registry'
import { ChatDebugShouldHavePayloadError } from '../src/parts/ChatDebugShouldHavePayloadError/ChatDebugShouldHavePayloadError.ts'
import * as ExecuteTest2 from '../src/parts/ExecuteTest2/ExecuteTest2.ts'
import * as ClipBoard from '../src/parts/TestFrameWorkComponentClipBoard/TestFrameworkComponentClipBoard.ts'
import * as TestType from '../src/parts/TestType/TestType.ts'

const timestampGenerator1 = (): number => 1000
const testFunction1 = async (): Promise<void> => {
  // Simulate successful test
}

const timestampGenerator2 = (): number => 2000
const testFunction2 = async (): Promise<void> => {
  throw new Error('Test failed')
}

const callCountState = {
  value: 0,
}
const timestampGenerator3 = (): number => {
  callCountState.value += 1
  return callCountState.value * 1000
}
const testFunction3 = async (): Promise<void> => {
  // Simulate some work
}

const timestampGenerator4 = (): number => 3000
const testFunction4 = async (): Promise<void> => {
  throw 'String error'
}

const timestampGenerator5 = (): number => 4000
const testFunction5 = async (): Promise<void> => {
  throw undefined
}

const timestampGenerator7 = (): number => 5000
const receivedGlobals: Record<string, unknown> = {}
const testFunction7 = async (globals: unknown): Promise<void> => {
  Object.assign(receivedGlobals, globals)
}

const timestampGenerator8 = (): number => 6000

const enableMemoryClipBoard = async (): Promise<void> => {
  await ClipBoard.enableMemoryClipBoard()
}

const enableAndDisableMemoryClipBoard = async (): Promise<void> => {
  await ClipBoard.enableMemoryClipBoard()
  await ClipBoard.disableMemoryClipBoard()
}

test('executeTest2 with successful test function', async () => {
  const globals = {}

  const result = await ExecuteTest2.executeTest2('test-name', testFunction1, globals, timestampGenerator1)

  expect(result.name).toBe('test-name')
  expect(result.error).toBeUndefined()
  expect(result.start).toBe(1000)
  expect(result.end).toBe(1000)
  expect(result.duration).toBe(0)
  expect(result.formattedDuration).toBe('0.00ms')
  expect(result.type).toBe(TestType.Pass)
  expect(result.background).toBe('green')
  expect(result.text).toBe('test passed in 0.00ms')
})

test('executeTest2 with failing test function', async () => {
  const globals = {}

  const result = await ExecuteTest2.executeTest2('failing-test', testFunction2, globals, timestampGenerator2)

  expect(result.name).toBe('failing-test')
  expect(result.error).toBeInstanceOf(Error)
  expect(result.error).toMatchObject({ message: 'Test failed' })
  expect(result.start).toBe(2000)
  expect(result.end).toBe(2000)
  expect(result.duration).toBe(0)
  expect(result.formattedDuration).toBe('0.00ms')
  expect(result.type).toBe(TestType.Fail)
  expect(result.background).toBe('red')
  expect(result.text).toBe('test failed: Error: Test failed')
})

test('executeTest2 with different timestamps', async () => {
  const globals = {}

  const result = await ExecuteTest2.executeTest2('timed-test', testFunction3, globals, timestampGenerator3)

  expect(result.name).toBe('timed-test')
  expect(result.error).toBeUndefined()
  expect(result.start).toBe(1000)
  expect(result.end).toBe(2000)
  expect(result.duration).toBe(1000)
  expect(result.formattedDuration).toBe('1000.00ms')
  expect(result.type).toBe(TestType.Pass)
  expect(result.background).toBe('green')
  expect(result.text).toBe('test passed in 1000.00ms')
})

test('executeTest2 with non-Error exception', async () => {
  const globals = {}

  const result = await ExecuteTest2.executeTest2('string-error-test', testFunction4, globals, timestampGenerator4)

  expect(result.name).toBe('string-error-test')
  expect(result.error).toBe('String error')
  expect(result.start).toBe(3000)
  expect(result.end).toBe(3000)
  expect(result.duration).toBe(0)
  expect(result.formattedDuration).toBe('0.00ms')
  expect(result.type).toBe(TestType.Fail)
  expect(result.background).toBe('red')
  expect(result.text).toBe('test failed: String error')
})

test('executeTest2 with undefined error', async () => {
  const globals = {}

  const result = await ExecuteTest2.executeTest2('undefined-error-test', testFunction5, globals, timestampGenerator5)

  expect(result.name).toBe('undefined-error-test')
  expect(result.error).toBeUndefined()
  expect(result.start).toBe(4000)
  expect(result.end).toBe(4000)
  expect(result.duration).toBe(0)
  expect(result.formattedDuration).toBe('0.00ms')
  expect(result.type).toBe(TestType.Pass)
  expect(result.background).toBe('green')
  expect(result.text).toBe('test passed in 0.00ms')
})

test('executeTest2 with globals passed to test function', async () => {
  const globals = { anotherValue: 42, testValue: 'hello' }

  const result = await ExecuteTest2.executeTest2('globals-test', testFunction7, globals, timestampGenerator7)

  expect(result.name).toBe('globals-test')
  expect(result.error).toBeUndefined()
  expect(receivedGlobals).toStrictEqual(globals)
  expect(result.type).toBe(TestType.Pass)
})

test('executeTest2 adds autofix action for chat debug shouldHavePayload failures', async () => {
  const globals = {}
  const error = new ChatDebugShouldHavePayloadError({ expected: true }, { actual: true })
  const testFunction = async (): Promise<void> => {
    throw error
  }

  const result = await ExecuteTest2.executeTest2('autofix-test', testFunction, globals, timestampGenerator8)

  expect(result.type).toBe(TestType.Fail)
  expect(result.autoFixError).toStrictEqual({
    actualPayload: {
      actual: true,
    },
    code: 'chat-debug.should-have-payload',
    expectedPayload: {
      expected: true,
    },
  })
  expect(result.overlayActions).toStrictEqual([
    {
      command: 'Test.tryAutoFix',
      id: 'chat-debug-should-have-payload-autofix',
      label: 'Autofix',
    },
  ])
})

test('executeTest2 disables the memory clipboard after a successful test', async () => {
  using mockRpc = RendererWorker.registerMockRpc({
    'ClipBoard.disableMemoryClipBoard'() {
      return undefined
    },
    'ClipBoard.enableMemoryClipBoard'() {
      return undefined
    },
  })
  const result = await ExecuteTest2.executeTest2('memory-clipboard-test', enableMemoryClipBoard, {}, timestampGenerator1)

  expect(result.type).toBe(TestType.Pass)
  expect(mockRpc.invocations).toStrictEqual([['ClipBoard.enableMemoryClipBoard'], ['ClipBoard.disableMemoryClipBoard']])
})

test('executeTest2 disables the memory clipboard after a failing test', async () => {
  using mockRpc = RendererWorker.registerMockRpc({
    'ClipBoard.disableMemoryClipBoard'() {
      return undefined
    },
    'ClipBoard.enableMemoryClipBoard'() {
      return undefined
    },
  })
  const testError = new Error('Test failed')
  const testFunction = async (): Promise<void> => {
    await ClipBoard.enableMemoryClipBoard()
    throw testError
  }

  const result = await ExecuteTest2.executeTest2('failing-memory-clipboard-test', testFunction, {}, timestampGenerator1)

  expect(result.error).toBe(testError)
  expect(result.type).toBe(TestType.Fail)
  expect(mockRpc.invocations).toStrictEqual([['ClipBoard.enableMemoryClipBoard'], ['ClipBoard.disableMemoryClipBoard']])
})

test('executeTest2 does not disable the memory clipboard twice', async () => {
  using mockRpc = RendererWorker.registerMockRpc({
    'ClipBoard.disableMemoryClipBoard'() {
      return undefined
    },
    'ClipBoard.enableMemoryClipBoard'() {
      return undefined
    },
  })
  const result = await ExecuteTest2.executeTest2('manual-memory-clipboard-cleanup-test', enableAndDisableMemoryClipBoard, {}, timestampGenerator1)

  expect(result.type).toBe(TestType.Pass)
  expect(mockRpc.invocations).toStrictEqual([['ClipBoard.enableMemoryClipBoard'], ['ClipBoard.disableMemoryClipBoard']])
})
