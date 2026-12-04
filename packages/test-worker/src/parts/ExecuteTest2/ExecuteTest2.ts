import type { ExecuteTestResult } from '../ExecuteTestResult/ExecuteTestResult.ts'
import { callFunction } from '../CallFunction/CallFunction.ts'
import { ChatDebugShouldHavePayloadError } from '../ChatDebugShouldHavePayloadError/ChatDebugShouldHavePayloadError.ts'
import { formatDuration } from '../FormatDuration/FormatDuration.ts'
import * as MemoryClipBoardState from '../MemoryClipBoardState/MemoryClipBoardState.ts'
import * as ClipBoard from '../TestFrameWorkComponentClipBoard/TestFrameworkComponentClipBoard.ts'
import * as TestType from '../TestType/TestType.ts'

const getAutoFixProperties = (error: unknown): Pick<ExecuteTestResult, 'autoFixError' | 'overlayActions'> => {
  const isChatDebugPayloadError = error instanceof ChatDebugShouldHavePayloadError && error.actualPayload !== undefined
  const autoFixProperties = isChatDebugPayloadError
    ? {
        autoFixError: {
          actualPayload: error.actualPayload,
          code: error.code,
          expectedPayload: error.expectedPayload,
        },
        overlayActions: [
          {
            command: 'Test.tryAutoFix',
            id: 'chat-debug-should-have-payload-autofix',
            label: 'Autofix',
          },
        ],
      }
    : {}
  return autoFixProperties
}

export const executeTest2 = async <T>(
  name: string,
  fn: (globals: T) => unknown,
  globals: T,
  timestampGenerator: () => number,
): Promise<ExecuteTestResult> => {
  const getTimestamp = timestampGenerator
  const start = getTimestamp()
  let error = await callFunction(fn, globals)
  if (MemoryClipBoardState.isEnabled()) {
    const cleanupError = await callFunction(ClipBoard.disableMemoryClipBoard, undefined)
    error ||= cleanupError
  }
  const end = getTimestamp()
  const duration = end - start
  const formattedDuration = formatDuration(duration)
  if (error) {
    const autoFixProperties = getAutoFixProperties(error)
    return {
      background: 'red',
      duration,
      end,
      error,
      formattedDuration,
      name,
      ...autoFixProperties,
      start,
      // eslint-disable-next-line @typescript-eslint/no-base-to-string -- Match native stringification for arbitrary values thrown by test scripts.
      text: `test failed: ${String(error)}`,
      type: TestType.Fail,
    }
  }
  return {
    background: 'green',
    duration,
    end,
    error: undefined,
    formattedDuration,
    name,
    start,
    text: `test passed in ${formattedDuration}`,
    type: TestType.Pass,
  }
}
