interface PreparedError {
  readonly codeframe?: string
  readonly codeFrame?: string
  readonly message?: string
  readonly stack?: string
}
import { ErrorWorker } from '@lvce-editor/rpc-registry'
import { printError } from '../PrintError/PrintError.ts'

const prepareError = 'Errors.prepare'
const ignoredCodeFrameStackLines = ['testWorkerMain.js', 'testWorkerMain.ts']

const formatPreparedError = (preparedError: PreparedError): string => {
  const codeFrame = preparedError.codeframe || preparedError.codeFrame
  return [preparedError.message, codeFrame, preparedError.stack].filter(Boolean).join('\n')
}

export const printTestError = async (error: unknown): Promise<void> => {
  try {
    const preparedError = await ErrorWorker.invoke(prepareError, error, {
      ignoredCodeFrameStackLines,
    })
    const formatted = formatPreparedError(preparedError)
    console.error(formatted)
  } catch {
    printError(error)
  }
}
